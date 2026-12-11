export interface SummarySegment {
  text: string;
  code?: boolean;
}

export interface PullRequestItem {
  number: number;
  href: string;
  state: 'merged' | 'open';
  ariaLabel: string;
}

export interface FossContribution {
  repo: string;
  repoUrl: string;
  ariaLabel: string;
  summary: readonly SummarySegment[];
  prs: readonly PullRequestItem[];
}

export const FOSS_CONTRIBUTIONS: readonly FossContribution[] = [
  {
    repo: 'roboflow/rf-detr',
    repoUrl: 'https://github.com/roboflow/rf-detr',
    ariaLabel: 'Open the roboflow/rf-detr repository on GitHub',
    summary: [
      { text: 'Enabled strict ' },
      { text: 'mypy', code: true },
      {
        text: ' type checking across core modules and fixed a model-context bug that reinitialized the detection head against cleared weights, in this real-time detection transformer library.',
      },
    ],
    prs: [
      {
        number: 1270,
        href: 'https://github.com/roboflow/rf-detr/pull/1270',
        state: 'merged',
        ariaLabel: 'roboflow/rf-detr pull request 1270, merged',
      },
      {
        number: 1273,
        href: 'https://github.com/roboflow/rf-detr/pull/1273',
        state: 'merged',
        ariaLabel: 'roboflow/rf-detr pull request 1273, merged',
      },
      {
        number: 1283,
        href: 'https://github.com/roboflow/rf-detr/pull/1283',
        state: 'merged',
        ariaLabel: 'roboflow/rf-detr pull request 1283, merged',
      },
      {
        number: 1288,
        href: 'https://github.com/roboflow/rf-detr/pull/1288',
        state: 'merged',
        ariaLabel: 'roboflow/rf-detr pull request 1288, merged',
      },
      {
        number: 1299,
        href: 'https://github.com/roboflow/rf-detr/pull/1299',
        state: 'merged',
        ariaLabel: 'roboflow/rf-detr pull request 1299, merged',
      },
    ],
  },
  {
    repo: 'roboflow/supervision',
    repoUrl: 'https://github.com/roboflow/supervision',
    ariaLabel: 'Open the roboflow/supervision repository on GitHub',
    summary: [
      {
        text: 'Fixed the pure-NumPy OpenCV fallback so thick annotation borders match OpenCV exactly, correcting every box drawn at the default thickness, in this computer vision utility library.',
      },
    ],
    prs: [
      {
        number: 2675,
        href: 'https://github.com/roboflow/supervision/pull/2675',
        state: 'merged',
        ariaLabel: 'roboflow/supervision pull request 2675, merged',
      },
    ],
  },
  {
    repo: 'kornia/kornia',
    repoUrl: 'https://github.com/kornia/kornia',
    ariaLabel: 'Open the kornia/kornia repository on GitHub',
    summary: [
      { text: 'Added pose error metrics and AUC scoring to ' },
      { text: 'kornia.metrics', code: true },
      {
        text: ", carrying a stalled contributor branch to completion and fixing silent-broadcast, threshold-truncation and NaN-propagation defects that produced out-of-range AUC values, in this differentiable computer vision library. Also replaced the keypoint API's bare ",
      },
      { text: 'NotImplementedError', code: true },
      { text: ' raises with messages naming the unsupported path and the supported alternative.' },
    ],
    prs: [
      {
        number: 3889,
        href: 'https://github.com/kornia/kornia/pull/3889',
        state: 'merged',
        ariaLabel: 'kornia/kornia pull request 3889, merged',
      },
      {
        number: 5122,
        href: 'https://github.com/kornia/kornia/pull/5122',
        state: 'merged',
        ariaLabel: 'kornia/kornia pull request 5122, merged',
      },
    ],
  },
  {
    repo: 'deepset-ai/haystack',
    repoUrl: 'https://github.com/deepset-ai/haystack',
    ariaLabel: 'Open the deepset-ai/haystack repository on GitHub',
    summary: [
      { text: 'Extended ' },
      { text: 'mypy', code: true },
      {
        text: ' checking from the library into the test suite across component directories, fixing list-invariance and protocol-narrowing failures, in this LLM orchestration framework.',
      },
    ],
    prs: [
      {
        number: 12318,
        href: 'https://github.com/deepset-ai/haystack/pull/12318',
        state: 'merged',
        ariaLabel: 'deepset-ai/haystack pull request 12318, merged',
      },
      {
        number: 12333,
        href: 'https://github.com/deepset-ai/haystack/pull/12333',
        state: 'merged',
        ariaLabel: 'deepset-ai/haystack pull request 12333, merged',
      },
      {
        number: 12319,
        href: 'https://github.com/deepset-ai/haystack/pull/12319',
        state: 'merged',
        ariaLabel: 'deepset-ai/haystack pull request 12319, merged',
      },
      {
        number: 12354,
        href: 'https://github.com/deepset-ai/haystack/pull/12354',
        state: 'merged',
        ariaLabel: 'deepset-ai/haystack pull request 12354, merged',
      },
    ],
  },
  {
    repo: 'apache/airflow',
    repoUrl: 'https://github.com/apache/airflow',
    ariaLabel: 'Open the apache/airflow repository on GitHub',
    summary: [
      { text: "Fixed the Amazon provider's " },
      { text: 'GCSToS3Operator', code: true },
      { text: ' so ' },
      { text: 'match_glob', code: true },
      { text: ' filtering is validated after Jinja template rendering.' },
    ],
    prs: [
      {
        number: 70723,
        href: 'https://github.com/apache/airflow/pull/70723',
        state: 'open',
        ariaLabel: 'apache/airflow pull request 70723, open',
      },
    ],
  },
];
