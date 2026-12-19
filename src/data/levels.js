export const WORLDS = [
  {
    id: 'world-1-c',
    worldLabel: 'WORLD 1: C',
    subtitle: 'Memory & Edge Cases',
    accentColor: 'cyan',
    levelId: 'c-1',
    iconName: 'Cpu',
  },
  {
    id: 'world-2-java',
    worldLabel: 'WORLD 2: JAVA',
    subtitle: 'OOP & Logic',
    accentColor: 'amber',
    levelId: 'java-1',
    iconName: 'Coffee',
  },
  {
    id: 'world-3-scripting',
    worldLabel: 'WORLD 3: SCRIPTING',
    subtitle: 'Automation',
    accentColor: 'lime',
    levelId: 'scripting-1',
    iconName: 'Terminal',
  },
  {
    id: 'world-4-networks',
    worldLabel: 'WORLD 4: NETWORKS',
    subtitle: 'Basic Configs & Packets',
    accentColor: 'fuchsia',
    levelId: 'networks-1',
    iconName: 'Network',
  },
];

export const LEVELS = [
  {
    id: 'c-1',
    worldId: 'world-1-c',
    worldLabel: 'WORLD 1: C',
    subtitle: 'Memory & Edge Cases',
    title: 'Sensor Array Overrun',
    ticketId: 'INC-1042',
    difficulty: 'ROOKIE',
    language: 'c',
    xpReward: 100,
    brief:
      'Our lab telemetry daemon reads 5 temperature sensors into a fixed buffer and computes their average. In production, the loop reads past the end of the array, causing garbage values and intermittent segfaults. Fix the bounds bug without changing the array size.',
    starterCode: `#include <stdio.h>

float average_temp(const int readings[], int count) {
    int sum = 0;
    // BUG: Sensor aggregator crashes or reads garbage on the last iteration
    for (int i = 0; i <= count; i++) {
        sum += readings[i];
    }
    return (float)sum / count;
}

int main(void) {
    int temps[5] = {22, 24, 21, 23, 25};
    printf("Avg Temp: %.2f\\n", average_temp(temps, 5));
    return 0;
}
`,
    expectedFixLogic:
      'The loop condition `i <= count` causes an off-by-one out-of-bounds read at `readings[count]` (index 5 for a 5-element array). Changing the loop condition to `i < count` (and optionally guarding `count <= 0`) fixes the bug.',
    hint: 'In C, an array of size `count` has valid indices from `0` to `count - 1`. Check the loop boundary condition.',
  },
  {
    id: 'java-1',
    worldId: 'world-2-java',
    worldLabel: 'WORLD 2: JAVA',
    subtitle: 'OOP & Logic',
    title: 'Admin Gatekeeper Failure',
    ticketId: 'INC-2019',
    difficulty: 'ROOKIE',
    language: 'java',
    xpReward: 100,
    brief:
      'Students and staff passing role = new String("ADMIN") from the campus API are being denied access by AuthGate.isAdminRole(). Even when the text is "ADMIN", the check returns false — and null inputs crash the service.',
    starterCode: `public class AuthGate {
    public static boolean isAdminRole(String role) {
        // BUG: Valid "ADMIN" strings from HTTP payloads are rejected
        if (role == "ADMIN") {
            return true;
        }
        return false;
    }

    public static void main(String[] args) {
        String incomingRole = new String("ADMIN");
        System.out.println("Access granted: " + isAdminRole(incomingRole));
    }
}
`,
    expectedFixLogic:
      'In Java, `==` compares object references, not string contents. The fix must use `.equals()` for value comparison, such as `"ADMIN".equals(role)` or checking `role != null && role.equals("ADMIN")`.',
    hint: 'In Java, `==` checks whether two String variables point to the exact same object in memory, not whether they contain the same characters.',
  },
  {
    id: 'scripting-1',
    worldId: 'world-3-scripting',
    worldLabel: 'WORLD 3: SCRIPTING',
    subtitle: 'Automation',
    title: 'Silent Log Alert Filter',
    ticketId: 'INC-3088',
    difficulty: 'OPERATIVE',
    language: 'python',
    xpReward: 100,
    brief:
      'Our overnight Python log watcher is supposed to extract every error line from server logs and trigger an alert. Right now it outputs 0 alerts even though the sample log contains "[ERROR]" and "ERROR:" entries.',
    starterCode: `SAMPLE_LOGS = [
    "[INFO] Server booted on port 8080",
    "[ERROR] Database connection timed out",
    "[WARN] High memory usage detected",
    "ERROR: Failed to flush cache",
]

def extract_errors(log_lines):
    alerts = []
    for line in log_lines:
        # BUG: Misses [ERROR] and ERROR: lines
        if "error" in line:
            alerts.append(line)
    return alerts

if __name__ == "__main__":
    found = extract_errors(SAMPLE_LOGS)
    print(f"Found {len(found)} error(s):")
    for item in found:
        print(" ->", item)
`,
    expectedFixLogic:
      'The substring check `"error" in line` is case-sensitive, so it skips `"[ERROR]"` and `"ERROR:"`. The student should normalize case (e.g., `"error" in line.lower()` or `"ERROR" in line.upper()` or case-insensitive regex).',
    hint: 'Python string membership (`in`) is case-sensitive. Look at the casing of the log tags vs. the string being searched.',
  },
  {
    id: 'networks-1',
    worldId: 'world-4-networks',
    worldLabel: 'WORLD 4: NETWORKS',
    subtitle: 'Basic Configs & Packets',
    title: 'Isolated Lab Subnet',
    ticketId: 'INC-4004',
    difficulty: 'OPERATIVE',
    language: 'json',
    xpReward: 100,
    brief:
      'PC-A and PC-B are wired to the same switch on the 192.168.10.0/24 lab LAN. PC-A can ping the router and external hosts, but PC-B cannot reach PC-A or the router. Inspect the network config and fix the misconfigured host.',
    starterCode: `{
  "subnet": "192.168.10.0/24",
  "router": {
    "ip": "192.168.10.1",
    "subnetMask": "255.255.255.0"
  },
  "hosts": {
    "PC-A": {
      "ip": "192.168.10.10",
      "subnetMask": "255.255.255.0",
      "defaultGateway": "192.168.10.1"
    },
    "PC-B": {
      "ip": "192.168.10.25",
      "subnetMask": "255.255.255.240",
      "defaultGateway": "192.168.10.1"
    }
  }
}
`,
    expectedFixLogic:
      'PC-B has a mismatched subnetMask `"255.255.255.240"` (/28, which covers 192.168.10.16–192.168.10.31), isolating it from PC-A (192.168.10.10) and the router (192.168.10.1). Changing PC-B\'s `subnetMask` to `"255.255.255.0"` puts all devices on the same /24 subnet.',
    hint: 'Compare `subnetMask` on PC-B with the `/24` LAN (`255.255.255.0`). A `/28` mask (`255.255.255.240`) shrinks the local address range so `.1` and `.10` look remote.',
  },
];

export function getLevelById(id) {
  return LEVELS.find((lvl) => lvl.id === id) || null;
}
