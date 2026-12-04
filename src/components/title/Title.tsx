import "./styles.css";

type Props = {
  eyebrow?: string;
  subtitle?: string;
  children: string | React.ReactNode;
};

export const Title: React.FC<Props> = ({ eyebrow, subtitle, children }) => {
  return (
    <header className="page-title">
      {eyebrow ? (
        <p
          className="sc-label page-title__eyebrow reveal-up"
          style={{ ["--delay" as string]: "40ms" }}
        >
          {eyebrow}
        </p>
      ) : null}
      <h1
        className="sc-display sc-display--lg page-title__heading reveal-up"
        style={{ ["--delay" as string]: "110ms" }}
      >
        {children}
      </h1>
      {subtitle ? (
        <p
          className="sc-body page-title__subtitle reveal-up"
          style={{ ["--delay" as string]: "190ms" }}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
};
