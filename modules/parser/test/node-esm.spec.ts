import {execFileSync, ExecFileSyncOptions} from 'child_process'
import {copyFileSync, mkdtempSync, mkdirSync, rmSync} from 'fs'
import {tmpdir} from 'os'
import {basename, join, resolve} from 'path'

const root = resolve(__dirname, '../../..')
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const packageDirs = ['core', 'drawing', 'parser'].map((name) => resolve(root, 'modules', name))

const buildTimeout = 300000

// execFileSync errors can be self-referential (err.error === err), which Jest cannot serialize; rethrow a plain Error.
const run = (file: string, args: string[], options: ExecFileSyncOptions): string => {
  try {
    return execFileSync(file, args, {encoding: 'utf8', stdio: 'pipe', ...options}) as string
  } catch (e) {
    const err = e as NodeJS.ErrnoException & {status?: number; signal?: string; stdout?: unknown; stderr?: unknown}
    const details = [
      `Command failed: ${file} ${args.join(' ')}`,
      err.code && `code: ${err.code}`,
      err.status != null && `status: ${err.status}`,
      err.signal && `signal: ${err.signal}`,
      err.stdout && `stdout:\n${String(err.stdout)}`,
      err.stderr && `stderr:\n${String(err.stderr)}`,
    ]
    throw new Error(details.filter(Boolean).join('\n'))
  }
}

// Under `yarn test`, yarn v1 injects npm_config_* vars (e.g. registry=https://registry.yarnpkg.com) that npm would honor;
// drop them so npm uses its own .npmrc configuration.
const npmEnv = (extra: typeof process.env = {}) => ({
  ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^npm_config_/i.test(key))),
  ...extra,
})

const runNpm = (args: string[], options: {cwd: string; env?: typeof process.env; timeout?: number}) =>
  run(npmCommand, args, {shell: process.platform === 'win32', ...options, env: npmEnv(options.env)})

const runNode = (args: string[], cwd: string) => run(process.execPath, args, {cwd})

beforeAll(() => {
  runNpm(['run', 'build', '--workspace=@msagl/core', '--workspace=@msagl/drawing', '--workspace=@msagl/parser'], {
    cwd: root,
    timeout: buildTimeout,
  })
}, buildTimeout + 10000)

test.each([
  ['@msagl/core', 'GeomGraph'],
  ['@msagl/drawing', 'DrawingGraph'],
  ['@msagl/parser', 'parseDot'],
])('loads %s in Node as ESM', (pkg, exportedName) => {
  const output = runNode(
    ['--input-type=module', '-e', `import {${exportedName}} from '${pkg}'; console.log(typeof ${exportedName});`],
    root,
  )
  expect(output.trim()).toBe('function')
})

test('built packages share graph types and support parsing and layout in Node', () => {
  runNode(
    [
      '--input-type=module',
      '-e',
      `
        import assert from 'node:assert/strict';
        import {Graph, GeomGraph, layoutGeomGraph} from '@msagl/core';
        import {DrawingGraph, Color} from '@msagl/drawing';
        import {parseDot} from '@msagl/parser';

        const graph = parseDot('digraph { a [color=red]; a -> b }');
        assert.ok(graph instanceof Graph);
        const drawing = DrawingGraph.getDrawingObj(graph);
        assert.ok(drawing instanceof DrawingGraph);
        assert.deepEqual(drawing.findNode('a').color, Color.Red);
        drawing.createGeometry();
        const geometry = GeomGraph.getGeom(graph);
        assert.ok(geometry instanceof GeomGraph);
        layoutGeomGraph(geometry);
        assert.equal(geometry.graph.deepEdgesCount, 1);
        assert.ok(geometry.boundingBox.width > 0);
        assert.ok(geometry.boundingBox.height > 0);
      `,
    ],
    root,
  )
})

test(
  'packages produced by npm pack work in an isolated consumer',
  () => {
    const tempDir = mkdtempSync(join(tmpdir(), 'msagl-node-esm-'))
    const packDir = join(tempDir, 'packs')
    const consumerDir = join(tempDir, 'consumer')
    mkdirSync(packDir)
    mkdirSync(consumerDir)

    try {
      const tarballs = packageDirs.map((packageDir) => {
        const output = runNpm(['pack'], {
          cwd: packageDir,
          env: {npm_config_pack_destination: packDir},
          timeout: buildTimeout,
        })
        return basename(output.trim())
      })

      for (const tarball of tarballs) {
        copyFileSync(join(packDir, tarball), join(consumerDir, tarball))
      }

      runNpm(['install', '--ignore-scripts', '--no-audit', '--no-fund', '--no-save', ...tarballs.map((tarball) => `./${tarball}`)], {
        cwd: consumerDir,
        timeout: buildTimeout,
      })

      const output = runNode(
        [
          '--input-type=module',
          '-e',
          `
            import assert from 'node:assert/strict';
            import {Graph, GeomGraph, layoutGeomGraph} from '@msagl/core';
            import {DrawingGraph, Color} from '@msagl/drawing';
            import {parseDot} from '@msagl/parser';

            const graph = parseDot('digraph { a [color=red]; a -> b }');
            assert.ok(graph instanceof Graph);
            const drawing = DrawingGraph.getDrawingObj(graph);
            assert.ok(drawing instanceof DrawingGraph);
            assert.deepEqual(drawing.findNode('a').color, Color.Red);
            drawing.createGeometry();
            const geometry = GeomGraph.getGeom(graph);
            assert.ok(geometry instanceof GeomGraph);
            layoutGeomGraph(geometry);
            assert.equal(geometry.graph.deepEdgesCount, 1);
            assert.ok(geometry.boundingBox.width > 0);
            assert.ok(geometry.boundingBox.height > 0);
          `,
        ],
        consumerDir,
      )
      expect(output).toBe('')
    } finally {
      rmSync(tempDir, {recursive: true, force: true})
    }
  },
  3 * buildTimeout,
)
