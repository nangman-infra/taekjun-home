import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ResumePage from "@/app/resume/page";

describe("Resume page", () => {
  it("학력과 활동 섹션을 렌더링한다", () => {
    render(<ResumePage />);

    expect(screen.getByText("한밭대학교")).toBeInTheDocument();
    expect(screen.getByText("낭만인프라")).toBeInTheDocument();
    expect(
      screen.getByText("모니터링 구축·운영 (Zabbix + Grafana)"),
    ).toBeInTheDocument();
  });

  it("연락처에 이메일과 GitHub 링크를 렌더링한다", () => {
    render(<ResumePage />);

    expect(
      screen.getByRole("link", { name: "taekjunnnn@gmail.com" }),
    ).toHaveAttribute("href", "mailto:taekjunnnn@gmail.com");
    expect(
      screen.getByRole("link", { name: "github.com/iamtaekjun" }),
    ).toBeInTheDocument();
  });

  it("자격증과 수상 경력을 렌더링한다", () => {
    render(<ResumePage />);

    expect(screen.getByText("정보처리기사")).toBeInTheDocument();
    expect(
      screen.getByText("SP!ED2025 Gold Award (iRE-Asia)"),
    ).toBeInTheDocument();
  });

  it("학술 발표를 렌더링한다", () => {
    render(<ResumePage />);

    expect(screen.getByText("학술 발표")).toBeInTheDocument();
    expect(
      screen.getByText(
        "「연합학습에 대한 최신 연구동향」, 한국통신학회 추계종합학술발표회 (1저자, 포스터)",
      ),
    ).toBeInTheDocument();
  });
});
