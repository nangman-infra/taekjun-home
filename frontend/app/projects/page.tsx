import Link from "next/link";

import { DiagramFigure, type Diagram } from "@/components/diagram-figure";

type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
  diagram?: Diagram;
};

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "NCP-UNIV",
    description: "ncp professional 과정에서 서비스 아키텍처 설계 및 구현 프로젝트를 진행했습니다.",
    tags: ["NCP", "Docker", "Grafana"],
    link: "https://github.com/iamtaekjun/HA_UNIV.git",
    linkLabel: "GitHub",
  },
  {
    id: 2,
    title: "PublicIs-MOA",
    description: "대전시에서 진행한 퍼블릭이즈 프로젝트입니다. 치매인식 개선을 위한 웹/앱 서비스 구현을 진행했습니다.",
    tags: ["Docker", "Next.js", "FastAPI", "PostgreSQL"],
    link: "https://github.com/PublicIsDJ/moa-app",
    linkLabel: "GitHub",
  },
  {
    id: 3,
    title: "낭만인프라 (Nangman Infra)",
    description:
      "학생 9명과 멘토 2명이 온프레미스 서버와 AWS를 하이브리드로 연결해 운영하는 셀프호스팅 인프라 팀입니다. 팀이 방화벽·VPN·CI/CD를 직접 구축·운영하고, 저는 그중 모니터링(Zabbix·Grafana), 장애 분석, Ansible 운영 자동화를 맡고 있습니다.",
    tags: ["OPNsense", "WireGuard", "Zabbix", "Grafana", "Ansible"],
    link: "https://nangman.cloud",
    linkLabel: "Website",
  },
  {
    id: 8,
    title: "AI 생성 방화벽 룰 검증 파이프라인",
    description:
      "LLM이 만든 방화벽 룰을 Podman 격리 랩에서 검증하고, 이상 시 자동 롤백하는 4인 팀 프로젝트입니다. 저는 격리 랩·자동 롤백·배치 통합을 맡았고(구현은 AI 코딩 도구와 협업), 1,113회 실험에서 롤백 복구 평균 0.363초를 확인했습니다.",
    tags: ["Podman", "nftables", "Python", "Ollama (LLM)", "자동 롤백"],
    link: "https://github.com/fire-balll/ai-firewall-validation",
    linkLabel: "GitHub",
    diagram: {
      src: "/diagrams/ai-firewall-pipeline.webp",
      alt: "AI 생성 방화벽 룰 검증 파이프라인 아키텍처",
      width: 2400,
      height: 867,
      caption:
        "팀원 PC에서 생성한 후보를 GitHub에 커밋, 검증 VM에서 정적 검증 → 위험도 분기 → Podman 랩 적용·감시·롤백 · 반려·롤백 이유는 피드백 JSON으로 2라운드 재생성 · 오류 주입 룰셋은 팀이 직접 작성",
    },
  },
  {
    id: 4,
    title: "클라우드스퀘어 현장실습 (NCP 인프라)",
    description:
      "클라우드스퀘어 현장실습에서 Naver Cloud Platform(NCP) 기반 클라우드 인프라를 설계·구축했습니다. 3-Tier 아키텍처로 서비스를 구현하고, 나라장터 공공 RFP를 분석해 요구사항에 맞는 LMS 인프라까지 구축했습니다.",
    tags: ["NCP", "3-Tier", "Linux", "MySQL", "Prometheus", "Grafana"],
    link: "https://velog.io/@iamtaekjun/클라우드스퀘어-현장실습-2차-과제",
    linkLabel: "velog",
    diagram: {
      src: "/diagrams/cloudsquare-lms.webp",
      alt: "나라장터 RFP 기반 LMS 인프라 아키텍처 (NCP)",
      width: 1758,
      height: 1800,
      caption:
        "2차 과제 · VPC 내 Private Subnet 3계층(Dev/App/DB), ALB 뒤 Web·WAS 2대, 관리자는 SSL VPN으로만 접근",
    },
  },
  {
    id: 7,
    title: "321km",
    description:
      "GPS로 실제 이동 거리를 감지해 남은 km를 실시간으로 카운트다운하는 세션 서비스입니다. 팀 프로젝트에서 인프라와 서버 이전을 맡아 Docker Compose 서비스(프론트·백엔드·PostgreSQL)를 새 온프레미스 서버로 옮기고, 다운타임 순서·pg_dumpall 백업·정합성 검증·롤백을 담은 런북을 작성했습니다. 운영 중 실시간 연결이 계속 끊긴다는 연락을 받고, /socket.io 요청이 프론트에서 308 리다이렉트되던 것을 찾아 프록시에서 백엔드로 직행시켜 약 45분 만에 복구했습니다.",
    tags: ["Docker Compose", "PostgreSQL", "Nginx Proxy Manager", "WebSocket"],
    link: "https://321km.nangman.cloud",
    linkLabel: "Website",
  },
  {
    id: 5,
    title: "Budgetly",
    description:
      "Azure Document Intelligence OCR로 영수증을 자동 인식해 조직 예산을 관리하는 PWA입니다. 백엔드 개발을 맡아 FastAPI 기반 REST API, OCR·PDF 리포트 연동, Firebase 데이터 연동을 구현했습니다. 국립한밭대학교 오픈소스 활용SW 경진대회 1등 수상작입니다.",
    tags: ["FastAPI", "Vue.js", "Firebase", "Azure OCR", "PWA", "AWS EC2"],
    link: "https://github.com/iamtaekjun/ossw-competition25-yee",
    linkLabel: "GitHub",
  },
  {
    id: 6,
    title: "SmartCoolParasol (SP!ED2025)",
    description:
      "한·중·일 학생이 모인 국제 캡스톤디자인 프로젝트입니다. 재생에너지 기반 스마트 파라솔로, 폭염 시 그늘과 물 분사로 주변 기온을 낮추고 강우 감지 시 각도를 높여 빗물을 수집합니다. 2인 소프트웨어 팀에서 Arduino/C++ 임베디드 제어(강우 감지 로직, 모드별 서보 제어, 센서 통합)를 담당했습니다. Gold Award 수상작입니다.",
    tags: ["Arduino", "C++", "IoT", "임베디드", "국제 캡스톤"],
    link: "https://github.com/iamtaekjun/SPEID2025_SmartCoolParasol",
    linkLabel: "GitHub",
  },
];

export default function ProjectsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      {/* Header */}
      <div className="mb-12">
        <p className="mb-3 font-mono text-xs text-muted-foreground">{"// projects"}</p>
        <h1 className="mb-4 text-3xl font-semibold tracking-tight">
          Projects
        </h1>
        <p className="text-muted-foreground">
          진행한 프로젝트들을 소개합니다.
        </p>
      </div>

      {/* Project Grid */}
      <div className="divide-y divide-border/60 border-t border-border/60">
        {PROJECTS.map((project, i) => (
          <div
            key={project.id}
            style={{ animationDelay: `${i * 80}ms` }}
            className="animate-fade-up py-8"
          >
            <h3 className="mb-2 font-semibold">{project.title}</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              {project.description}
            </p>

            {project.diagram && (
              <div className="mb-4">
                <DiagramFigure diagram={project.diagram} />
              </div>
            )}

            {/* Tags */}
            <div className="mb-4 flex flex-wrap gap-x-3 gap-y-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* External Link */}
            {project.link && (
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {project.linkLabel} →
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
