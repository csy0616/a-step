-- 자동 테스트가 쓰는 DB. docker compose를 처음 켤 때 한 번 실행된다.
CREATE DATABASE IF NOT EXISTS a_step_test CHARACTER SET utf8mb4;
GRANT ALL PRIVILEGES ON a_step_test.* TO 'a_step'@'%';
