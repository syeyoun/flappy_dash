// src/main.ts

/**
 * Nakama 서버 모듈을 초기화하는 함수.
 * 서버가 시작될 때 한 번 호출됩니다.
 *
 * @param ctx 런타임 컨텍스트 객체.
 * @param logger 로깅 객체.
 * @param nk Nakama 모듈 객체.
 *
 * Nakama 런타임 타입 정의를 위해 '@heroiclabs/nakama-common' 패키지가 설치되어 있어야 합니다.
 */
function InitModule(ctx: nkruntime.Context, logger: nkruntime.Logger, nk: nkruntime.Nakama): void {
  logger.info("InitModule이 호출되었습니다.");

  // 메인 리더보드를 생성하거나 이미 존재하면 확인합니다.
  createMainLeaderboard(ctx, logger, nk);

  // 여기에 다른 RPC, 훅, 매치 핸들러 등을 등록할 수 있습니다.
}

/**
* "main_leaderboard"라는 이름의 리더보드를 생성하는 함수.
* 리더보드가 이미 존재하면 오류를 발생시키지 않고 계속 진행합니다.
*
* @param ctx 런타임 컨텍스트 객체.
* @param logger 로깅 객체.
* @param nk Nakama 모듈 객체.
*/
function createMainLeaderboard(ctx: nkruntime.Context, logger: nkruntime.Logger, nk: nkruntime.Nakama): void {
  const leaderboardId: string = "main_leaderboard";
  const authoritative: boolean = false; // 클라이언트가 점수를 제출할 수 있도록 비권한적(non-authoritative)으로 설정
  const sortOrder: nkruntime.SortOrder = nkruntime.SortOrder.DESCENDING; // 점수가 높을수록 랭크가 높음
  const operator: nkruntime.Operator = nkruntime.Operator.BEST; // 가장 높은 점수 유지
  const resetSchedule: string | null = null; // 리더보드 리셋 스케줄 없음 (예: "0 0 * * 1"은 매주 월요일 자정)
  const metadata: object = {}; // 리더보드와 관련된 추가 메타데이터 (선택 사항)

  try {
      nk.leaderboardCreate(leaderboardId, authoritative, sortOrder, operator, resetSchedule, metadata);
      logger.info(`리더보드 생성 또는 이미 존재함: ${leaderboardId}`);
  } catch (error: any) {
      // leaderboardCreate는 이미 존재하는 리더보드에 대해 오류를 반환하지만,
      // 이 경우 일반적으로 무시해도 됩니다. 중요한 오류는 로그에 기록합니다.
      if (error.message && error.message.includes("already exists")) {
          logger.info(`리더보드 이미 존재: ${leaderboardId}`);
      } else {
          logger.error(`리더보드 생성 오류: ${error.message}`);
      }
  }
}
