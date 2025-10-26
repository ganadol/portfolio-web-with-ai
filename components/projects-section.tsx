import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

export function ProjectsSection() {
  const projects = [
    {
      title: "이커머스 플랫폼",
      description: "Next.js와 Stripe를 활용한 풀스택 이커머스 웹사이트. 실시간 재고 관리와 결제 시스템을 구현했습니다.",
      image: "/modern-ecommerce-website.png",
      tags: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "태스크 관리 앱",
      description: "팀 협업을 위한 실시간 태스크 관리 애플리케이션. 드래그 앤 드롭과 실시간 동기화 기능을 제공합니다.",
      image: "/task-management-dashboard.png",
      tags: ["React", "Firebase", "Material-UI", "WebSocket"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "날씨 대시보드",
      description:
        "실시간 날씨 정보와 예보를 제공하는 반응형 웹 애플리케이션. 위치 기반 서비스와 데이터 시각화를 구현했습니다.",
      image: "/weather-dashboard-interface.png",
      tags: ["React", "Chart.js", "OpenWeather API", "CSS Modules"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "포트폴리오 빌더",
      description: "개발자를 위한 포트폴리오 생성 도구. 템플릿 선택과 커스터마이징 기능을 제공합니다.",
      image: "/portfolio-builder-tool.jpg",
      tags: ["Next.js", "Supabase", "shadcn/ui", "Framer Motion"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">프로젝트</h2>
            <p className="text-lg text-muted-foreground text-pretty">제가 작업한 주요 프로젝트들을 소개합니다.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="relative h-48 overflow-hidden bg-muted">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-xs font-medium bg-secondary/10 text-secondary rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        라이브 보기
                      </a>
                    </Button>
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        코드 보기
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
