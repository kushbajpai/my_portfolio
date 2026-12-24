/** Hero walkthrough: a simplified picture of an email-automation pipeline. The message is invented. */
export const pipelineMessage: { text: string; entity?: boolean }[] = [
  { text: 'Hi team, ' },
  { text: 'please amend the settlement date', entity: true },
  { text: ' on trade ' },
  { text: 'T1042', entity: true },
  { text: ' to ' },
  { text: '14 March', entity: true },
  { text: '. The client confirmed this morning.' },
];

export type PipelineStage = { name: string; title: string } & (
  | { kind: 'message'; highlight: boolean }
  | { kind: 'matches'; matches: { label: string; score: number }[] }
  | { kind: 'fields'; fields: [string, string][] }
);

export const pipelineStages: PipelineStage[] = [
  { name: 'Email', title: 'A request lands in a shared mailbox', kind: 'message', highlight: false },
  { name: 'Intent', title: 'The model finds what is being asked', kind: 'message', highlight: true },
  {
    name: 'Ground',
    title: 'Similar past cases keep the answer honest',
    kind: 'matches',
    matches: [
      { label: 'Settlement date change', score: 92 },
      { label: 'Trade amendment', score: 71 },
      { label: 'Client confirmation', score: 38 },
    ],
  },
  {
    name: 'Structure',
    title: 'The reply is data a system can check',
    kind: 'fields',
    fields: [
      ['Intent', 'Amend settlement date'],
      ['Trade', 'T1042'],
      ['New date', '14 March'],
      ['Schema', 'Valid'],
    ],
  },
  {
    name: 'Route',
    title: 'It reaches the right queue',
    kind: 'fields',
    fields: [
      ['Queue', 'Trade amendments'],
      ['Summary', 'Move settlement of T1042 to 14 March'],
    ],
  },
];
