# User Experience for Uncertain Outputs

People need to understand when AI contributed to a result, what evidence it used, and how to correct or reject it. A good interface treats uncertainty as part of the workflow rather than hiding it behind fluent language or a generic confidence badge.

## Show the role the system played

Tell users what the feature does and what it does not do. If an answer uses sources, make them inspectable and connect each citation to the relevant material. A citation is evidence to review, not a guarantee that the model interpreted it correctly.

Provide correction, edit, undo, report, and handoff paths appropriate to the task. Make abstention a designed outcome: the system can request clarification, say evidence is missing, or route a high-impact decision to a qualified person.

## Avoid misleading confidence

A model's internal score or fluent tone is not automatically a calibrated probability. If confidence is shown, define what it means and evaluate it for the task. Prefer useful explanations of limitations—such as “no matching source found”—over an unsupported percentage.

Design for accessibility and differing user needs. Important disclosures should not rely only on color, and people should be able to review generated text before a consequential action.

## Try a paper prototype

Sketch two versions of an answer screen: one that offers unsupported certainty, and one that includes source links, editing, a clear limit, and a human handoff. Ask representative users what they believe the system did and what they would do if it were wrong.

## What to remember

The interface shapes trust and behavior. Preserve user agency, expose relevant evidence, and make correction easy. Human review is meaningful only when the reviewer has context, time, and authority to disagree.

### Further reading

* [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993) — communicating model use and limitations.
* [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — human oversight and risk.
* [AI Applications Engineering learning path](/articles/ai-applications-engineering/) — complete path and capstone.
