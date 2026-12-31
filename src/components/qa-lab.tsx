"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { CircleCheck, CircleX, Download, FlaskConical, Play } from "lucide-react";
import { checkCart, examples, sampleCart } from "../data/lab";
import styles from "./qa-lab.module.css";

function Snippet({ code }: { code: string }) {
  const tokens = code.split(/("[^"]*"|\.\w+|\b(?:test|expect|async|await|class|readonly|const|constructor)\b)/g);
  return (
    <pre className={styles.snippet}>
      <code>
        {tokens.map((token, index) => {
          if (index % 2 === 0) return token;
          // Let narrow screens wrap chained calls without breaking an amount in two.
          if (token.startsWith(".")) return <span key={index}><wbr />{token}</span>;
          return (
            <span key={index} className={token.startsWith('"') ? styles.string : styles.keyword}>
              {token}
            </span>
          );
        })}
      </code>
    </pre>
  );
}

function Examples() {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const example = examples[selected]!;
  const tabId = (index: number) => `${id}-tab-${index}`;

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const count = examples.length;
    const destinations: Record<string, number> = {
      ArrowRight: (selected + 1) % count,
      ArrowLeft: (selected + count - 1) % count,
      Home: 0,
      End: count - 1,
    };
    const next = destinations[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(tabId(next))?.focus();
  }

  return (
    <div className={styles.examples}>
      <div role="tablist" aria-label="Checkout testing examples" className={styles.tabs}>
        {examples.map(({ tab }, index) => (
          <button
            key={tab}
            id={tabId(index)}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls={id}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={navigate}
          >
            {tab}
          </button>
        ))}
      </div>
      <div id={id} role="tabpanel" aria-labelledby={tabId(selected)} tabIndex={0} className={styles.panel}>
        <h3>{example.title}</h3>
        <p>{example.description}</p>
        {"code" in example ? (
          <Snippet code={example.code} />
        ) : (
          <dl className={styles.details}>
            {example.details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

function baht(value: number) {
  return `${value < 0 ? "−" : ""}฿${Math.abs(value)}`;
}

function CheckoutDemo() {
  const [bug, setBug] = useState(false);
  const [report, setReport] = useState<ReturnType<typeof checkCart> | null>(null);
  const cart = sampleCart(bug);
  const download = report && JSON.stringify(
    { demo: "SAVE10 checkout", currency: "THB", simulatedBug: bug, ...report },
    null,
    2,
  );
  return (
    <div className={styles.demo}>
      <h3><FlaskConical size={21} aria-hidden="true" />Checkout demo</h3>
      <p>Test a sample cart with two ฿250 items and a 10% coupon. Checks run locally in your browser.</p>
      <dl className={styles.totals}>
        {cart.map(({ label, actual, expected }, index) => {
          const passed = report?.checks[index]?.passed;
          return (
            <div key={label}>
              <dt>
                {passed === true && <CircleCheck size={17} className={styles.pass} aria-label="Passed" />}
                {passed === false && <CircleX size={17} className={styles.fail} aria-label="Failed" />}
                {label}
              </dt>
              <dd>
                {passed === false && <span className={styles.fail}>Expected {baht(expected)}</span>}
                {baht(actual)}
              </dd>
            </div>
          );
        })}
      </dl>
      <button
        type="button"
        className={styles.switch}
        role="switch"
        aria-checked={bug}
        onClick={() => {
          setBug(!bug);
          setReport(null);
        }}
      >
        Simulate a discount bug
        <span aria-hidden="true" />
      </button>
      <button type="button" className={styles.run} onClick={() => setReport(checkCart(cart))}>
        <Play size={16} aria-hidden="true" />Run checks
      </button>
      <div className={styles.report}>
        <span role="status" className={report?.failed ? styles.fail : styles.pass}>
          {report && `${report.passed} passed, ${report.failed} failed`}
        </span>
        {download && (
          <a
            href={`data:application/json;charset=utf-8,${encodeURIComponent(download)}`}
            download={`checkout-${bug ? "bug" : "baseline"}.json`}
            aria-label="Download JSON report"
          >
            <Download size={15} aria-hidden="true" />JSON report
          </a>
        )}
      </div>
    </div>
  );
}

export function QaLab() {
  return (
    <div className={styles.lab}>
      <Examples />
      <CheckoutDemo />
    </div>
  );
}
