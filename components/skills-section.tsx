import { Card } from "@/components/ui/card"

export function SkillsSection() {
  const skillCategories = [
    {
      category: "프론트엔드",
      skills: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "TypeScript", level: 90 },
        { name: "JavaScript", level: 95 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 90 },
      ],
    },
    {
      category: "백엔드 & 도구",
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Git", level: 90 },
        { name: "REST API", level: 85 },
        { name: "GraphQL", level: 75 },
        { name: "Firebase", level: 80 },
        { name: "Supabase", level: 75 },
      ],
    },
    {
      category: "디자인 & 기타",
      skills: [
        { name: "Figma", level: 85 },
        { name: "Responsive Design", level: 95 },
        { name: "UI/UX", level: 85 },
        { name: "Accessibility", level: 80 },
        { name: "Performance", level: 85 },
        { name: "SEO", level: 80 },
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">기술 스택</h2>
            <p className="text-lg text-muted-foreground text-pretty">제가 사용하는 주요 기술들과 숙련도입니다.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <Card key={index} className="p-6 space-y-6">
                <h3 className="text-xl font-bold text-center">{category.category}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-secondary rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12">
            <Card className="p-8">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-bold">추가 역량</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    "애자일 방법론",
                    "코드 리뷰",
                    "테스트 주도 개발",
                    "성능 최적화",
                    "크로스 브라우저 호환성",
                    "반응형 디자인",
                    "웹 접근성",
                    "팀 협업",
                    "기술 문서 작성",
                    "멘토링",
                  ].map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 text-sm font-medium bg-secondary/10 text-secondary rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
