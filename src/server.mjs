import { buildPreview } from "./build.mjs";
import { createPreviewServer } from "./http.mjs";
const output = await buildPreview({review:true});
const args = process.argv.slice(2);
const portIndex = args.indexOf("--port");
const port = Number(portIndex >= 0 ? args[portIndex+1] : process.env.PORT || 4173);
const server = createPreviewServer(output);
server.listen(port, "0.0.0.0", () => console.log(`Preview ready on port ${port}`));
process.on("SIGTERM", () => server.close());
