export class AccountRemovalError extends Error {
    constructor(message) {
        super(message);
        this.name = "AccountRemovalError";
    }
}

export function planAccountRemoval(account, email, expectedAction) {
    if (!account) throw new AccountRemovalError("La cuenta ya no existe.");
    if (!email || !Array.isArray(account.owners) || !account.owners.includes(email)) {
        throw new AccountRemovalError("Ya no eres titular de esta cuenta.");
    }

    const remainingOwners = account.owners.filter((owner) => owner !== email);
    const action = remainingOwners.length > 0 ? "leave" : "delete";
    if (action !== expectedAction) {
        throw new AccountRemovalError("Los titulares han cambiado. Revisa la cuenta e inténtalo de nuevo.");
    }

    if (action === "delete") {
        if (account.loans != null && !Array.isArray(account.loans)) {
            throw new AccountRemovalError("No se pueden comprobar los préstamos de esta cuenta.");
        }
        if (account.loans?.some((loan) => loan?.status !== "Pagado")) {
            throw new AccountRemovalError("No se puede eliminar la cuenta mientras tenga préstamos pendientes.");
        }
    }

    return { action, remainingOwners };
}
