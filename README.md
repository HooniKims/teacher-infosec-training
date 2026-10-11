# 교사를 위한 정보보안·개인정보보호 연수 사이트

정적 사이트(HTML/CSS/JS, 빌드 없음). 페이지 내용은 영상 제작 폴더의 `production/src/scenes.json`에서
`python3 production/scripts/build_site.py`로 생성합니다. 직접 `index.html`을 고치지 말고 스크립트를 다시 실행하세요.

## 공개 전 할 일
1. 음성(GPT-SoVITS) 합성·연결 후 최종 영상 렌더
2. 웹용 영상 인코딩 → 호스팅 위치 결정(아래) → `config.js`의 `src` 입력
3. `vercel.json`의 `"git": {"deploymentEnabled": false}`를 삭제하거나 `true`로 바꿔 자동 배포 켜기

## 영상 호스팅
GitHub는 100MB 넘는 파일을 받지 않으므로 MP4는 저장소에 넣지 않습니다(`.gitignore`).
Vercel Blob, YouTube(일부 공개) 임베드, 학교 CDN 중 하나를 쓰고 주소를 `config.js`에 넣습니다.
