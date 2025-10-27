export function formatMoneyValue(value: number): string {
    return value.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
}
