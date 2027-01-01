// User-approved synthetic review narrative. No employer or customer data.
export const stages = [
  {
    short: "Discover",
    headline: "Eight units. Two orders. One business outcome.",
    copy: "The executive sponsor and the domain team define the outcome: keep inventory correct while deciding which order can be fulfilled. Both synthetic orders request all eight available units.",
    owner: "Customer sponsor + domain team",
    ledger: "Both orders requested eight. Available stock: eight. No allocation yet.",
    visual: "Two trucks wait at opposite dispatch lanes. The same eight cartons sit at the shared inventory point.",
  },
  {
    short: "Question & delete",
    headline: "Remove the work before automating it.",
    copy: "The forward-deployed engineers embed with the customer, timebox the problem, establish the baseline and question the requirements. In this illustrated old workflow, remove duplicate spreadsheet entry, status chasing and the extra handoff. Keep the rules and accountable approval.",
    owner: "FDE lead + customer operators",
    ledger: "Eight units remain available. No handoff is allowed to create another eight.",
    visual: "Three illustrative manual workstations recede. The shared inventory and the two dispatch lanes remain.",
  },
  {
    short: "Simplify",
    headline: "One allocation. One award.",
    copy: "Implement the smallest deterministic decision. A valid transaction awards the eight units once. The losing request cannot allocate the same stock. Order B remains unallocated and may need a purchase request.",
    owner: "FDE engineers + domain owner",
    ledger: "Order A: eight allocated. Order B: zero allocated. Available stock: zero.",
    visual: "The original eight cartons move to order A’s dispatch lane. Order B stays empty.",
  },
  {
    short: "Prove",
    headline: "Accelerate only what can be verified.",
    copy: "The independent verifier checks the invariant, retry behavior, permissions and failure cases. The delivery lead reviews the evidence. The human release owner and the customer must accept the operational result before rollout. A faster implementation is not a reason to skip a check.",
    owner: "Independent verifier + FDE lead",
    ledger: "One award, eight allocated, zero available. The losing request does not change stock.",
    visual: "A verification checkpoint appears beside the inventory ledger. No inventory is moved a second time.",
  },
  {
    short: "Agent & accept",
    headline: "Let an agent recommend. Let people own the decision.",
    copy: "A recorded agent proposal suggests a purchase request for order B. The domain owner reviews it. Human approval authorizes the simulated request, not a second allocation. Read back the unchanged inventory, hand off to the customer and feed adoption lessons into the product playbook.",
    owner: "Human release owner + customer operations",
    ledger: "Order B remains unallocated. A proposal is not inventory.",
    visual: "An outlined procurement area marks a suggestion for order B. No physical units are created.",
  },
] as const

export const evidence = [
  { value: "180", label: "Measured contests", detail: "One award in each contest. No double allocations." },
  { value: "480", label: "Retries rejected", detail: "The repeated requests did not receive another allocation." },
  { value: "13", label: "Independent acceptance cases", detail: "Separate business acceptance checks." },
  { value: "4", label: "Kani harnesses", detail: "Formal checks of specified Rust properties." },
  { value: "8", label: "Planted defects caught", detail: "Deliberate faults detected by the checks." },
] as const

export const sources = [
  { name: "OpenAI · Forward-deployed engineer", href: "https://openai.com/careers/forward-deployed-engineer-%28fde%29-seattle-seattle/", detail: "Customer discovery, technical scope, design, deployment, adoption and evaluation feedback." },
  { name: "OpenAI · FDE manager", href: "https://openai.com/careers/manager-forward-deployed-engineering-nyc-new-york-city/", detail: "Team delivery, cross-functional leadership and reusable deployment playbooks." },
  { name: "Anthropic · Forward-deployed engineer", href: "https://job-boards.greenhouse.io/anthropic/jobs/5302966008", detail: "Embedded customer engineering, production artifacts, safety, evaluation and repeatable deployment patterns." },
  { name: "SpaceX · Regional director", href: "https://job-boards.greenhouse.io/spacex/jobs/8946156002", detail: "Translate ambiguous business problems into scoped deliverables, coach teams and establish handoff and repeatable practices." },
] as const
