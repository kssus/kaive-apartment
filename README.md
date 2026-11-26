# kaive-apt

계양신도시 카이브 유보라의 분양 안내 사이트입니다. React, Vite, TanStack Router, Tailwind CSS로 실행합니다.

## 로컬 실행

Node.js 22.13 이상 또는 24 이상이 필요합니다.

```powershell
npm.cmd ci
npm.cmd run dev
```

## 빌드

```powershell
npm.cmd run build
npm.cmd run preview
```

배포 결과물은 `dist/`에 생성됩니다. 정적 호스팅에서는 `/about`과 같은 경로로 직접 접속할 수 있도록 파일이 없는 경로를 `index.html`로 연결하세요.

사이트 이미지는 `src/assets/site/`에 있습니다. 메인 영상, 웹 폰트, 지도 링크는 외부 서비스를 사용합니다. 관심고객등록 화면의 양식은 입력 확인용입니다. 실제 분양 상담은 화면에 표시된 전화로 할 수 있습니다.