import { css } from "styled-system/css";

import ComponentGenerator from "../ComponentGenerator";
import type { PageComponent } from "../types";

interface PageBodyProps {
  components?: PageComponent[] | null;
}

export default function PageBody({ components }: PageBodyProps) {
  return (
    <div className={css({ display: "grid" })}>
      <ComponentGenerator components={components ?? []} />
    </div>
  );
}
