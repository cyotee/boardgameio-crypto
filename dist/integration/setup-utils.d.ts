interface SetupPlayerState {
    playerOrder: string[];
    setupPlayerIndex: number;
}
export declare function getCurrentSetupPlayer<S extends SetupPlayerState>(state: S): string;
export declare function advanceSetupPlayer<S extends SetupPlayerState>(state: S): boolean;
export declare function resetSetupPlayer<S extends SetupPlayerState>(state: S): void;
export declare function lookupCardIdFromPoint(cardPointLookup: Record<string, string>, point: string): string | null;
export declare function deterministicShuffle<T>(arr: T[], seedHex: string): T[];
export {};
//# sourceMappingURL=setup-utils.d.ts.map