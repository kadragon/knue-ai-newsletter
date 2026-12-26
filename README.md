# 한국교원대학교 교수자를 위한 AI 활용 안내서

[안내서 열기](https://kadragon.github.io/knue-ai-newsletter/)

ChatGPT나 Claude를 선택하면 해당 도구를 다룬 뉴스레터를 최신 호부터 볼 수 있습니다. 프로젝트 만들기, 모델 선택, 데스크톱 앱에서 폴더 활용하기 등을 다룹니다. 일부 호에서는 모의 화면을 눌러 단계를 따라 하거나 짧은 영상을 볼 수 있습니다.

## 로컬에서 실행하기

GitHub Actions와 같은 버전인 Node.js 26.12.0과 pnpm 12.14.0을 기준으로 합니다. 별도로 설정할 환경 변수나 시크릿은 없습니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

[로컬 안내서](http://localhost:4321/knue-ai-newsletter/)를 열어 확인합니다. 개발 서버를 중지하려면 `pnpm astro dev stop`을 실행합니다.

## 원고와 사이트 구성

- [src/content/issues/](src/content/issues/)에 한 호씩 MDX로 작성합니다. 원고를 담은 폴더 이름(`chatgpt` 또는 `claude`)과 [원고 설정](src/content.config.ts)의 `tool` 값이 일치해야 합니다.
- [src/pages/](src/pages/)에는 홈과 도구별 목록, 개별 안내 페이지가 있습니다. [src/components/](src/components/)에는 실습과 모의 화면이 있습니다.
- [video/](video/)에는 영상 제작 파일을, [public/videos/](public/videos/)에는 사이트에 게시할 영상을 둡니다.

## 검사와 배포

`pnpm check`로 타입을 검사하고 `pnpm build`로 정적 사이트를 `dist/`에 생성합니다. 별도 테스트 스크립트는 없습니다.

[GitHub Actions](.github/workflows/deploy.yml)는 `main` 대상 PR에서 타입 검사와 빌드를 실행합니다. `main`에 변경 사항이 반영되면 GitHub Pages에 자동으로 배포합니다. 공개 사이트이므로 구성원 전용 자료는 올리지 않습니다.

뉴스레터는 [작성 지침](docs/email-style.md)에 따라 소개와 안내서 링크를 담아 학교 메일로 직접 보냅니다. 영상 제작과 배포 절차는 [운영 문서](docs/runbook.md)를 참고하세요.
