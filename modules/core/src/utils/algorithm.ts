import {CancelToken} from './cancelToken'

export abstract class Algorithm {
  ProgressStep() {
    // todo: Implement
  }
  /** throws an Error if the cancel token, when there is one, has been canceled */
  throwIfCanceled() {
    if (this.cancelToken != null) this.cancelToken.throwIfCanceled()
  }
  constructor(cancelToken: CancelToken) {
    this.cancelToken = cancelToken
  }
  abstract run(): void
  cancelToken: CancelToken
}
