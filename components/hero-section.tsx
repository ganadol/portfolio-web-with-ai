"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance">
              안녕하세요,
              <br />
              <span className="text-secondary">프론트엔드 개발자</span>
              <br />
              홍길동입니다
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              사용자 경험을 최우선으로 생각하며, 아름답고 효율적인 웹 애플리케이션을 만듭니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild>
              <a href="#projects">프로젝트 보기</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">연락하기</a>
            </Button>
          </div>

          <div className="pt-12 animate-bounce">
            <a href="#about" className="inline-block text-muted-foreground hover:text-foreground transition-colors">
              <ArrowDown className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
