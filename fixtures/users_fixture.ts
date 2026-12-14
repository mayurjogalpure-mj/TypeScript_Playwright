import { test as base } from "@playwright/test"

type User = {
    username: string,
    password: string
}

type MyFixtures = {
    users: {
        standard: User,
        lockedOut: User
    }
}

export const test = base.extend<MyFixtures>({
    users: async ({ }, use) => {
        await use({
            standard: {
                username: "standard_user",
                password: "secret_sauce"
            },
            lockedOut: {
                username: "locked_out_user",
                password: "secret_sauce"
            }
        })
    }
});

export { expect } from "@playwright/test";