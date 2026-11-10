import { defineConfig } from "orval";

export default defineConfig({
    evo: {
        input: {
            target: "http://localhost:8080/v3/api-docs",
        },
        output: {
            mode: "split",
            target: "./src/api/bytefight.ts",
            schemas: "./src/api/model",
            client: "fetch",
            formatter: "prettier",
            override: {
                mutator: {
                    path: './src/api/orvalServerMutator.ts',
                    name: 'orvalServerMutator',
                },
                fetch: {
                    forceSuccessResponse: false,
                    includeHttpResponseReturnType: false
                },
            },
            
        },
    },
});