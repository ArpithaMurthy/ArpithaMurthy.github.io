export default {
  slug: "systems-request-journey",
  title: "One request through a software system",
  concerns: "State | contracts | latency | partial failure",
  animate: true,
  reference: [
    [["Person", "requests a page"]],
    [["Client and network", "DNS · connection · HTTP"]],
    [["Operating system", "process · memory · sockets"]],
    [["Application service", "validate · authorize · coordinate"]],
    [["Database", "query · transaction · durable state"]],
    [["Response and telemetry", "result · error · measurements"]],
  ],
};
