import { C_LEVELS } from './c';
import { DBMS_LEVELS } from './dbms';
import { DSA_LEVELS } from './dsa';
import { JAVA_LEVELS } from './java';
import { NETWORKS_LEVELS } from './networks';
import { SCRIPTING_LEVELS } from './scripting';

export const SEED_CATEGORIES = [
  {
    id: 'c-rescue',
    name: 'C',
    description: 'Debug pointer arithmetic, memory bounds, string terminators, and UB bugs.',
    accentColor: '#39FF14',
    order: 1,
    iconName: 'Cpu',
  },
  {
    id: 'java-rescue',
    name: 'Java',
    description: 'Fix OOP, collections, null safety, equals/hashCode, and concurrency bugs.',
    accentColor: '#A855F7',
    order: 2,
    iconName: 'Coffee',
  },
  {
    id: 'scripting-rescue',
    name: 'Scripting',
    description: 'Rescue broken Bash pipelines, quoting, regex, and Python automation scripts.',
    accentColor: '#39FF14',
    order: 3,
    iconName: 'Terminal',
  },
  {
    id: 'networks-rescue',
    name: 'Basic Computer Networks',
    description: 'Repair subnet masks, gateways, VLANs, routing, DNS, and firewall configs.',
    accentColor: '#A855F7',
    order: 4,
    iconName: 'Network',
  },
  {
    id: 'dsa-rescue',
    name: 'DSA',
    description: 'Debug broken arrays, linked lists, stacks, queues, trees, sorting, and search algorithms.',
    accentColor: '#39FF14',
    order: 5,
    iconName: 'Binary',
  },
  {
    id: 'dbms-rescue',
    name: 'DBMS & SQL',
    description: 'Fix broken SQL queries, JOINs, constraints, transactions, and normalization bugs.',
    accentColor: '#A855F7',
    order: 6,
    iconName: 'Database',
  },
];

export const SEED_LEVELS_BY_CATEGORY = {
  'c-rescue': C_LEVELS,
  'java-rescue': JAVA_LEVELS,
  'scripting-rescue': SCRIPTING_LEVELS,
  'networks-rescue': NETWORKS_LEVELS,
  'dsa-rescue': DSA_LEVELS,
  'dbms-rescue': DBMS_LEVELS,
};

export const ALL_SEED_LEVELS = [
  ...C_LEVELS,
  ...JAVA_LEVELS,
  ...SCRIPTING_LEVELS,
  ...NETWORKS_LEVELS,
  ...DSA_LEVELS,
  ...DBMS_LEVELS,
];
