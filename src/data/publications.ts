export interface PublicationTableRow {
  label: string;
  value: string;
}

export interface PublicationData {
  slug: string;
  pageTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  venue: string;
  discussSubject: string;
  abstract: readonly string[];
  approachTitle: string;
  approachId: string;
  approachBullets: readonly string[];
  resultsTitle: string;
  resultsType: 'bullets' | 'table' | 'paragraph';
  resultsBullets?: readonly string[];
  resultsTable?: readonly PublicationTableRow[];
  resultsNote?: string;
  resultsParagraph?: string;
  areas: readonly string[];
}

export const PUBLICATIONS: Record<string, PublicationData> = {
  chainattest: {
    slug: 'chainattest',
    pageTitle: 'ChainAttest | Atikul Islam Munna',
    metaDescription:
      'A protocol for carrying machine-learning attestations and privacy-preserving evaluation claims across chains as typed, proof-backed evidence.',
    eyebrow: 'Research · 2026',
    title:
      'ChainAttest: Cross-Chain Verification of Privacy-Preserving ML Attestations from Permissioned to Public Blockchains',
    venue: 'Manuscript in preparation',
    discussSubject: 'ChainAttest research',
    abstract: [
      'Blockchain bridges are built to move assets, but machine-learning provenance needs a different payload: typed evidence about a model’s identity, its dataset and training commitments, and how it performed in evaluation. ChainAttest is a protocol and reference implementation that carries these attestations across chains.',
      'A committee authenticates each source record after a finality window, while ML-specific Groth16 proofs verify its meaning on the destination chain, so source authenticity and semantic verification stay separate. Evaluation claims are privacy-preserving: the destination chain sees a proved verdict over blinded commitments, never the score or the sample counts. A coordinator builds, signs, submits and recovers the whole flow end to end, for both EVM and permissioned Fabric-style sources.',
    ],
    approachTitle: 'Contributions',
    approachId: 'pub-contributions',
    approachBullets: [
      'Typed relay packages for model attestations and evaluation claims, verified by destination contracts with replay protection and revocation handling.',
      'A blinded evaluation circuit that proves a minimum sample size and a pass threshold over Poseidon commitments, without revealing the underlying counts.',
      'Committee authentication for both EVM and permissioned Fabric-style sources, kept independent of the semantic proofs.',
      'An operational coordinator with SQLite persistence, restart recovery and an authenticated HTTP signer boundary.',
    ],
    resultsTitle: 'Evaluation',
    resultsType: 'bullets',
    resultsBullets: [
      'Gas compared against a trusted-bridge baseline and a naive digest anchor, on both the EVM and the Fabric source paths.',
      'Scaling sweeps over Merkle tree depth and evaluation batch count, plus a repeated 30-run end-to-end benchmark.',
      'A run on the Sepolia public testnet matched local devnet gas within 24 gas (under 0.005%).',
    ],
    areas: [
      'Blockchain',
      'Zero-Knowledge Proofs',
      'AI Provenance',
      'Privacy-Preserving Evaluation',
      'Smart Contracts',
    ],
  },
  flightmight: {
    slug: 'flightmight',
    pageTitle: 'flightMight | Atikul Islam Munna',
    metaDescription:
      'A persistence-gated GPS spoofing detector that runs inside ArduPilot firmware on a custom STM32H743 flight controller.',
    eyebrow: 'Research · 2026',
    title: 'flightMight: In-Firmware GPS Spoofing Detection on a Custom Flight Controller',
    venue: 'Manuscript in preparation',
    discussSubject: 'flightMight research',
    abstract: [
      'GPS spoofing detectors for small drones usually run on a companion computer that reads telemetry, so they depend on a link that can be lost, delayed or attacked. This work moves a five-feature, persistence-gated spoofing detector into the flight firmware itself.',
      'Running as an ArduPilot Lua script on AZKAREL, a custom STM32H743 flight controller, the detector reads the EKF’s normalised innovations directly and combines them with position, velocity, acceleration and GNSS-quality residuals into an anomaly score that must persist before an alarm is raised. The work also covers the board bring-up needed to host it: an ArduPilot hardware definition, sensor calibration tooling and a MuJoCo physics bridge for software-in-the-loop testing.',
    ],
    approachTitle: 'Contributions',
    approachId: 'pub-contributions',
    approachBullets: [
      'A firmware-resident detector that reads EKF innovations through the flight controller’s own estimator instead of MAVLink telemetry.',
      'ArduPilot board support for AZKAREL: a hardware definition, bench calibration tools and a MuJoCo SITL bridge.',
      'A frame-of-reference correction that compares GPS kinematic acceleration with gravity-compensated IMU acceleration, removing false alarms that had triggered on every clean flight.',
    ],
    resultsTitle: 'Results in simulation',
    resultsType: 'table',
    resultsTable: [
      { label: 'Clean flight, 252 s', value: 'No false positives' },
      {
        label: 'Gradual 0.08 m/s spoofing ramp',
        value: 'Suspicious at 1.70 s, confirmed at 5.00 s',
      },
      {
        label: 'Raw residual at confirmation',
        value: '0.10 m, against 10.3 m of actual displacement',
      },
    ],
    resultsNote:
      'Validated in software-in-the-loop simulation. Hardware validation is pending, and detector thresholds will be recalibrated against real sensor noise.',
    areas: ['Drone Security', 'GNSS Spoofing', 'Embedded Systems', 'State Estimation', 'ArduPilot'],
  },
  resqswarm: {
    slug: 'resqswarm',
    pageTitle: 'resQswarm | Atikul Islam Munna',
    metaDescription:
      'A multi-agent RL drone swarm for search and rescue that keeps working when its coordinating drone is lost or attacked.',
    eyebrow: 'Research · 2026',
    title: 'resQswarm: Secure Search and Rescue Drone Swarm',
    venue: 'Manuscript in preparation',
    discussSubject: 'resQswarm research',
    abstract: [
      'resQswarm studies how a small drone swarm can keep searching when its coordinator is lost or attacked. Five simulated drones search a disaster area under a policy trained with multi-agent reinforcement learning. One drone acts as the mother: it fuses the shared search map, assigns sectors and sends heartbeats.',
      'If the mother is destroyed, stops responding or is compromised, a child drone takes over through a signed succession protocol, and this repeats down to the last drone. Every drone flies on a custom cascaded flight controller and carries a security layer against GPS spoofing, RF jamming and firmware attacks.',
    ],
    approachTitle: 'Approach',
    approachId: 'pub-contributions',
    approachBullets: [
      'Two simulation levels: training in GPU-vectorised VMAS and evaluation in full PyBullet quadrotor physics, with one policy that runs in both.',
      'A custom cascaded flight controller with attitude, rate and altitude loops, validated against a reference PID controller under gusts and waypoint jumps.',
      'Signed swarm messaging with replay protection and attestation, plus attacker models for GPS spoofing, jamming and compromised firmware.',
      'Sensor models with datasheet-based noise parameters and a lawnmower sector sweep as the search baseline.',
    ],
    resultsTitle: 'Current status',
    resultsType: 'paragraph',
    resultsParagraph:
      'The flight controller, simulation worlds and sensor models are implemented. Swarm training and the attack experiments are in progress.',
    areas: ['Multi-Agent RL', 'Drone Swarms', 'Robotics', 'Cyber-Physical Security', 'Simulation'],
  },
};
