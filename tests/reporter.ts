import type { Reporter, TestCase } from 'vitest/node';

export default class CustomReporter implements Reporter {
  private failures: Array<{ fullName: string; message: string }> = [];

  onTestCaseResult(testCase: TestCase) {
    const result = testCase.result();

    if (result.state === 'passed') {
      console.error(`✅ ${testCase.fullName}`);
    } else if (result.state === 'failed') {
      const error = (result.errors ?? [])[0];
      this.failures.push({
        fullName: testCase.fullName,
        message: error?.message ?? '',
      });
    }
  }

  onTestRunEnd() {
    const prefix = this.failures.length > 1 ? '❌ ' : '';

    for (const { message } of this.failures) {
      const colonIndex = message.indexOf(': expected');
      const cleanMessage = colonIndex !== -1
        ? message.substring(0, colonIndex)
        : message;

      const formatted = cleanMessage
        .match(/.{1,68}(\s|$)/g)
        ?.map((s: string) => s.trim())
        .filter(Boolean)
        .join('\n') || cleanMessage;

      console.error(`${prefix}${formatted}`);
    }
  }
}
