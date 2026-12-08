import { HttpContext } from '@adonisjs/core/http'
import { NextFn } from '@adonisjs/core/types/http'
import { Authenticators } from '@adonisjs/auth/types'

/**
 * Silent auth middleware silently checks if the user is logged-in.
 * The request continues as usual even when the user is not logged-in,
 * so controllers can read "ctx.auth.user" when a valid token is present.
 */
export default class SilentAuthMiddleware {
  async handle(
    ctx: HttpContext,
    next: NextFn,
    options: {
      guards?: (keyof Authenticators)[]
    } = {}
  ) {
    await ctx.auth.checkUsing(options.guards)
    return next()
  }
}
