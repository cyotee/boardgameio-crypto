import { sha256Hex } from "../sha256";
export function getCurrentSetupPlayer(state) {
    return state.playerOrder[state.setupPlayerIndex];
}
export function advanceSetupPlayer(state) {
    state.setupPlayerIndex++;
    return state.setupPlayerIndex >= state.playerOrder.length;
}
export function resetSetupPlayer(state) {
    state.setupPlayerIndex = 0;
}
export function lookupCardIdFromPoint(cardPointLookup, point) {
    for (const [cardId, cardPoint] of Object.entries(cardPointLookup)) {
        if (cardPoint === point)
            return cardId;
    }
    return null;
}
function isHex(s) {
    return typeof s === "string" && /^[0-9a-fA-F]+$/.test(s);
}
export function deterministicShuffle(arr, seedHex) {
    const out = arr.slice();
    const len = out.length;
    if (len <= 1)
        return out;
    if (!isHex(seedHex) || seedHex.length === 0)
        return out;
    let counter = 0;
    const nextU32 = () => {
        const bytes = new TextEncoder().encode(`${seedHex}:${counter++}`);
        const hex = sha256Hex(bytes);
        return parseInt(hex.slice(0, 8), 16) >>> 0;
    };
    for (let i = len - 1; i > 0; i--) {
        const j = nextU32() % (i + 1);
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}
//# sourceMappingURL=setup-utils.js.map