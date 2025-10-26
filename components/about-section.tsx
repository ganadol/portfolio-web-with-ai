import { Card } from "@/components/ui/card"
import { Briefcase, GraduationCap } from "lucide-react"

export function AboutSection() {
  const experiences = [
    {
      icon: Briefcase,
      title: "시니어 프론트엔드 개발자",
      company: "테크 컴퍼니",
      period: "2022 - 현재",
      description: "React와 Next.js를 활용한 대규모 웹 애플리케이션 개발 및 팀 리딩",
    },
    {
      icon: Briefcase,
      title: "프론트엔드 개발자",
      company: "스타트업",
      period: "2020 - 2022",
      description: "신규 서비스 프론트엔드 아키텍처 설계 및 구현",
    },
    {
      icon: GraduationCap,
      title: "컴퓨터공학 학사",
      company: "한국대학교",
      period: "2016 - 2020",
      description: "소프트웨어 공학 전공, 우등 졸업",
    },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">소개</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              5년 이상의 경력을 가진 프론트엔드 개발자로, 사용자 중심의 웹 애플리케이션을 만드는 것에 열정을 가지고
              있습니다.
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-foreground leading-relaxed">
              저는 최신 웹 기술을 활용하여 성능이 뛰어나고 접근성이 좋은 웹 애플리케이션을 개발합니다. 특히 React,
              Next.js, TypeScript를 주로 사용하며, 사용자 경험을 개선하고 비즈니스 목표를 달성하는 데 집중합니다.
            </p>
            <p className="text-foreground leading-relaxed">
              팀과의 협업을 중요하게 생각하며, 코드 리뷰와 지식 공유를 통해 함께 성장하는 것을 즐깁니다. 새로운 기술을
              배우는 것을 좋아하며, 개발 커뮤니티에 적극적으로 참여하고 있습니다.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold">경력 및 학력</h3>
            <div className="grid gap-6">
              {experiences.map((exp, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <exp.icon className="h-6 w-6 text-secondary" />
                      </div>
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <h4 className="text-lg font-semibold">{exp.title}</h4>
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                      </div>
                      <p className="text-sm font-medium text-secondary">{exp.company}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
