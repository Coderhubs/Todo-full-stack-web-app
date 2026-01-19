# SKILLS.md - Manual for Reusable Agent Skills in Todo App

## Overview
This manual documents reusable agent skills (tools/functions) for the Todo AI Chatbot and cloud-native deployment. These skills enable subagents to handle specific tasks modularly, supporting bonus features like Reusable Intelligence (+200 points) and Cloud-Native Blueprints (+200 points). Skills are implemented using OpenAI Agents SDK and MCP SDK, with subagents for spec-driven generation.

Skills are defined as callable functions or tools that agents can invoke. They promote reusability across phases (e.g., from console app to Kubernetes deployment).

## Core Skills

### 1. Task Management Skills (Basic/Intermediate/Advanced Levels)
- **Add Task**: Creates a new todo item with title, description, priority, tags, due date, and recurrence.
  - Input: Natural language (e.g., "Add weekly meeting at 2 PM").
  - Output: Task ID and confirmation.
  - Reusability: Used in console, web, and chatbot interfaces.
  - Implementation: SQLModel ORM for persistence in Neon DB.

- **Delete Task**: Removes a task by ID or description match.
  - Input: Task ID or keyword.
  - Output: Success message or error.
  - Reusability: Integrated with authentication for user-specific deletion.

- **Update Task**: Modifies task details (e.g., reschedule, change priority).
  - Input: Task ID, updates (e.g., "Reschedule to tomorrow").
  - Output: Updated task details.

- **View Task List**: Retrieves and filters tasks by status, priority, date, or search.
  - Input: Filter criteria.
  - Output: Formatted list (console/table/JSON).

- **Mark as Complete**: Toggles completion status with optional reminders.
  - Input: Task ID.
  - Output: Status update.

### 2. AI Chatbot Skills (Phase III+)
- **Natural Language Parsing**: Interprets user commands (e.g., "Reschedule my morning meetings to 2 PM").
  - Input: User message.
  - Output: Parsed intent and parameters.
  - Reusability: Subagent for OpenAI ChatKit/Agents SDK.

- **Voice Command Processing** (Bonus +200): Converts speech to text and invokes other skills.
  - Input: Audio input.
  - Output: Processed command.
  - Implementation: Integrate with browser APIs or MCP SDK.

- **Multi-Language Support** (Bonus +100): Translates commands (e.g., Urdu support).
  - Input: Message in any language.
  - Output: Translated and processed.

### 3. Cloud-Native Deployment Skills (Phases IV-V)
- **Deployment Blueprint Generation**: Creates Helm Charts/Kubernetes manifests from specs.
  - Input: Spec file.
  - Output: YAML manifests for Minikube/DOKS.
  - Reusability: Subagent skill for kubectl-ai/kagent.

- **Event-Driven Processing**: Handles task events via Kafka/Dapr (e.g., reminders).
  - Input: Event trigger.
  - Output: Notification or update.

## Subagent Development
Subagents are specialized agents with these skills:
- **Spec Architect Subagent**: Generates specs from user prompts.
- **Deployment Subagent**: Handles Docker/K8s deployments.
- Usage: Define in CLAUDE.md or subagent prompts (e.g., from repository templates).

## Integration Guidelines
1. Each skill should be atomic and perform a single function well
2. Skills should be idempotent where possible
3. Error handling should be consistent across all skills
4. Logging and monitoring should be built into each skill
5. Skills should accept structured input and return predictable output