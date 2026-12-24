## What you will learn

You type a question into a chatbot and the answer flows out piece by piece. What happens in between? This topic follows, in numbers and matrix shapes, how a large language model (LLM) takes in a sentence and produces the next token, one at a time. It runs from the basics of training a neural network, through the Transformer and the paper 'Attention Is All You Need', how answers are generated and served, and on to agents, where the model gets work done by calling tools.

## Suggested order

1. **Basics**: [loss functions and gradient descent](/wiki/ai-llm/gradient-descent) → backpropagation → matrix multiplication and tensors → softmax.
2. **Turning language into numbers**: [tokenization and byte-pair encoding (BPE)](/wiki/ai-llm/tokenization-bpe) → embeddings → next-token prediction.
3. **Transformer**: [self-attention](/wiki/ai-llm/self-attention) → [scaled dot-product attention](/wiki/ai-llm/scaled-dot-product-attention) → [multi-head attention](/wiki/ai-llm/multi-head-attention), then positional encoding and the causal mask.
4. **Paper: Attention Is All You Need**: see why it was written, then follow its sections in order with [reading the paper section by section](/wiki/ai-llm/paper-walkthrough).
5. **How an LLM writes an answer**: [autoregressive decoding](/wiki/ai-llm/autoregressive-decoding) → sampling → the [KV cache](/wiki/ai-llm/kv-cache), which stores the keys and values of tokens already read.
6. **Training and alignment**: pretraining → supervised fine-tuning → learning from human preferences, plus prompting and retrieval-augmented generation.
7. **Serving**: [prefill and decode](/wiki/ai-llm/prefill-decode) → [vLLM and PagedAttention](/wiki/ai-llm/vllm-pagedattention) → [continuous batching](/wiki/ai-llm/continuous-batching).
8. **Agents and integration**: [neoclouds](/wiki/ai-llm/neocloud) is about the companies that rent out graphics processing units (GPUs) for AI, so you can read it on its own. The rest goes [what an AI agent is](/wiki/ai-llm/ai-agent) → [tool calling](/wiki/ai-llm/tool-calling) → [MCP (Model Context Protocol)](/wiki/ai-llm/mcp) → [building MCP servers: auth and security](/wiki/ai-llm/mcp-auth-security) → [putting an MCP server in front of internal systems](/wiki/ai-llm/mcp-server-build) → [ways to connect agents besides MCP](/wiki/ai-llm/agent-integration-patterns) → [an agent for every employee](/wiki/ai-llm/enterprise-agents) → [AI and MCP gateways](/wiki/ai-llm/ai-gateway) → [masking personal data](/wiki/ai-llm/pii-masking).

**Read AI agents and tool calling before MCP.** MCP is an open protocol that connects an app to outside tools through one shared agreement, so until you know how tool calling runs, you can't see what that agreement settles. If you only need agents, read just [next-token prediction](/wiki/ai-llm/next-token-prediction) and [prompting and in-context learning](/wiki/ai-llm/in-context-learning), then jump to 8.

## Questions to carry

- How many rows and columns do this step's input and output matrices have?
- Why are attention scores divided by the square root of the key vector's dimension (d_k)?
- Without the key-value cache, what would be computed again for every token?
- The model only writes a request to call a tool. So who actually runs it and checks it?

The table of contents is in the suggested order. The map below and "Links to other topics" show why the pages connect, with a reason for each link.
