import { strict as assert } from "node:assert";
import { test } from "node:test";
import { AccountRemovalError, planAccountRemoval } from "./accountRemoval.js";

test("salir de una cuenta compartida conserva a los demás titulares, incluso con préstamos", () => {
    const account = { owners: ["a@example.test", "b@example.test"], loans: [{ status: "Pendiente" }] };
    assert.deepEqual(planAccountRemoval(account, "a@example.test", "leave"), {
        action: "leave",
        remainingOwners: ["b@example.test"],
    });
});

test("el último titular puede eliminar solo si no hay préstamos pendientes", () => {
    const account = { owners: ["a@example.test"], loans: [{ status: "Pagado" }] };
    assert.equal(planAccountRemoval(account, "a@example.test", "delete").action, "delete");
    assert.throws(() => planAccountRemoval({ ...account, loans: [{ status: "Pendiente" }] }, "a@example.test", "delete"), /préstamos pendientes/);
    assert.throws(() => planAccountRemoval({ ...account, loans: [{}] }, "a@example.test", "delete"), /préstamos pendientes/);
    assert.throws(() => planAccountRemoval({ ...account, loans: "inválido" }, "a@example.test", "delete"), /comprobar los préstamos/);
});

test("rechaza datos desactualizados y usuarios que ya no son titulares", () => {
    assert.throws(() => planAccountRemoval(null, "a@example.test", "delete"), AccountRemovalError);
    assert.throws(() => planAccountRemoval({ owners: ["b@example.test"] }, "a@example.test", "delete"), /Ya no eres titular/);
    assert.throws(() => planAccountRemoval({ owners: ["a@example.test"] }, "a@example.test", "leave"), /titulares han cambiado/);
    assert.throws(() => planAccountRemoval({ owners: ["a@example.test", "b@example.test"] }, "a@example.test", "delete"), /titulares han cambiado/);
});
