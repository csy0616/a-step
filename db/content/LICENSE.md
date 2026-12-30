# 단어 데이터 라이선스

`words.js`는 [TOEIC Service List 1.2](https://www.newgeneralservicelist.com/toeic-service-list)
(Browne, C. & Culligan, B.)에서 단어 420개와 순위를 가져와 만든 데이터입니다.
원본이 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ko)이므로 `words.js`도 같은 라이선스로 배포합니다.

바꾼 점: 상위 600위에서 420개를 골라 주제별로 묶고, 순위 밖의 단어 140개와 우리말 뜻, 예문, 해석을 새로 넣었습니다.

# 음성 자료 라이선스

`accents.js`의 문장과 `public/audio/accent`의 녹음은 [CSTR VCTK Corpus 0.92](https://doi.org/10.7488/ds/2645)
(Yamagishi, J., Veaux, C. & MacDonald, K., University of Edinburgh)에서 골랐습니다. 원본은 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko)입니다.
바꾼 점: 앞뒤의 조용한 부분을 자르고 소리 크기를 맞춰 mp3로 바꿨으며, 우리말 해석과 문제를 새로 붙였습니다.

`public/audio/part4`는 같은 자료로 학습한 [Piper의 vctk 음성](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/vctk/medium)으로 직접 쓴 글을 읽힌 합성 음성입니다.

# 나머지

이 폴더의 다른 파일(문법, 리스닝, 리딩, 오픽)은 직접 쓴 콘텐츠입니다. 시중 교재나 기출문제를 옮기지 않았습니다.
