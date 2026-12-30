// a place holder for the cancelled flag
export class CancelToken {
  /** throws an Error if the token has been canceled */
  throwIfCanceled() {
    if (this.canceled) throw new Error('Algorithm was cancelled')
  }
  canceled_: boolean

  // Set this flag to true when you want to cancel the layout.
  get canceled() {
    return this.canceled_
  }
  set canceled(value) {
    this.canceled_ = value
  }
}
