import { experimental_createMCPClient } from "@ai-sdk/mcp";
import { Experimental_StdioMCPTransport } from "@ai-sdk/mcp/mcp-stdio";

async function testMCPServer() {
  console.log("Starting MCP client test...\n");

  const transport = new Experimental_StdioMCPTransport({
    command: "bun",
    args: ["run", "./build/index.js"],
  });

  try {
    console.log("Creating MCP client...");
    const client = await experimental_createMCPClient({
      transport,
    });

    console.log("✅ MCP client connected successfully!\n");

    console.log("Fetching tools...");
    const tools = await client.tools();

    console.log(`✅ Found ${Object.keys(tools).length} tool(s):\n`);
    for (const [name, tool] of Object.entries(tools)) {
      console.log(`  - ${name}`);
      console.log(`    Description: ${tool.description}`);
      console.log(`    Parameters: ${JSON.stringify(tool.parameters, null, 2)}\n`);
    }

    await client.close();
    console.log("✅ Test completed successfully!");
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

testMCPServer();
