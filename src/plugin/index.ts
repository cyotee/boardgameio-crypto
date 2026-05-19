// Plugin entrypoint placeholder until boardgame.io crypto plugin code is migrated.
export interface BoardgameioCryptoPluginOptions {
  enabled?: boolean;
}

export function createBoardgameioCryptoPlugin(
  options: BoardgameioCryptoPluginOptions = {},
): BoardgameioCryptoPluginOptions {
  return { enabled: options.enabled ?? true };
}
