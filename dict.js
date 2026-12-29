// 시험 용어: 제품 이름과 개념. 문제에서 한 덩어리로 뜻이 나오고, 단어장 '필수 용어'에도 나온다.
const TERMS = parse(`
digital transformation=디지털 전환. 기술로 일하는 방식을 바꾸는 것
vendor lock-in=업체 종속. 한 업체에 묶여 옮기기 어려운 상태
open source=오픈소스. 코드가 공개된 소프트웨어
open standard=개방형 표준. 누구나 쓸 수 있는 공통 규격
hybrid cloud=하이브리드 클라우드. 자체 환경 + 퍼블릭 클라우드
private cloud=프라이빗 클라우드. 한 조직만 쓰는 클라우드
public cloud=퍼블릭 클라우드. 업체가 여러 고객에게 제공하는 클라우드
multicloud=멀티클라우드. 클라우드 업체를 둘 이상 쓰는 것
on-premises=온프레미스. 회사가 직접 가진 장비에서 운영
scalability=확장성. 필요에 따라 늘리고 줄이는 능력
latency=지연 시간. 데이터가 오가는 데 걸리는 시간
bandwidth=대역폭. 한 번에 보낼 수 있는 데이터 양
region=리전. 데이터 센터가 모인 지역
zone=영역. 리전 안의 독립된 구역
infrastructure as a service=서비스형 인프라. 서버를 빌리고 운영체제부터 직접 관리
platform as a service=서비스형 플랫폼. 코드만 쓰고 나머지는 업체가 관리
software as a service=서비스형 소프트웨어. 완성된 앱을 바로 사용
IaaS=서비스형 인프라. 운영체제부터 직접 관리
PaaS=서비스형 플랫폼. 코드만 쓰면 됨
SaaS=서비스형 소프트웨어. 완성된 앱을 사용
agentic AI=에이전트형 AI. 목표를 받고 스스로 계획해 실행하는 AI
data lake=데이터 레이크. 원본 그대로 쌓아 두는 저장소
data warehouse=데이터 웨어하우스. 정리된 데이터를 분석하는 저장소
structured data=정형 데이터. 행과 열로 정리된 데이터
unstructured data=비정형 데이터. 음성, 이미지처럼 틀이 없는 데이터
relational database=관계형 데이터베이스. 표로 연결된 데이터베이스
NoSQL=비관계형 데이터베이스. 표 형식이 아닌 유연한 구조
SQL=데이터베이스에 질문하는 언어
first-party data=우리가 고객에게서 직접 모은 데이터
second-party data=협력사가 모아서 나눠 준 데이터
third-party data=외부 업체에서 사 온 데이터
data residency=데이터 상주. 데이터가 실제로 저장되는 위치
data activation=데이터 활성화. 분석 결과를 실제 행동에 쓰는 것
BigQuery ML=SQL로 머신러닝 모델을 만드는 기능
BigQuery Omni=다른 클라우드의 데이터를 옮기지 않고 BigQuery로 분석
BigQuery=서버 관리 없이 대용량을 분석하는 데이터 웨어하우스
Cloud SQL=관리형 관계형 데이터베이스(MySQL, PostgreSQL, SQL Server)
Spanner=전 세계로 확장되는 관계형 데이터베이스
Bigtable=대용량, 저지연 NoSQL 데이터베이스
Firestore=모바일·웹 앱용 문서형 NoSQL 데이터베이스
Cloud Storage=파일과 이미지를 저장하는 객체 스토리지
storage class=스토리지 클래스. 접근 빈도에 따른 저장 등급
Standard=자주 접근하는 데이터용 등급
Nearline=월 1회 정도 접근하는 데이터용 등급
Coldline=분기 1회 정도 접근하는 데이터용 등급
Archive=연 1회 미만 접근하는 데이터용 등급. 저장 비용이 가장 낮음
Autoclass=스토리지 클래스를 자동으로 바꿔 주는 기능
Looker=대시보드와 데이터 시각화 도구(BI)
Pub/Sub=이벤트와 메시지를 실시간으로 받아 전달하는 서비스
Dataflow=데이터를 실시간·일괄 처리하는 서비스
object storage=객체 스토리지. 파일을 통째로 저장하는 방식
machine learning=머신러닝. 데이터에서 패턴을 배우는 기술
generative AI=생성형 AI. 글, 이미지 등 새 콘텐츠를 만드는 AI
explainable AI=설명 가능한 AI. 결정 이유를 이해할 수 있게 하는 것
foundation model=파운데이션 모델. 여러 작업에 쓰는 대형 기본 모델
large language model=대규모 언어 모델(LLM)
deep learning=딥러닝. 신경망을 깊게 쌓은 머신러닝
custom model=커스텀 모델. 우리 데이터로 직접 만든 모델
Gemini Enterprise Agent Platform=AI 에이전트와 모델을 만들고 관리하는 플랫폼(이전 Vertex AI)
Gemini=글, 이미지, 영상을 다루는 구글의 AI 모델
Vision API=사진 속 물체와 글자를 인식하는 API
Speech-to-Text API=말을 글로 바꾸는 API
Text-to-Speech API=글을 말로 바꾸는 API
Cloud Translation API=글을 다른 언어로 번역하는 API
AutoML=전문가가 아니어도 우리 데이터로 모델을 만드는 도구
Tensor Processing Units=텐서 처리 장치. 구글의 AI 전용 칩
TPU=텐서 처리 장치. 구글의 AI 전용 칩
completeness=완전성. 빈칸이 없는 정도
uniqueness=고유성. 중복이 없는 정도
timeliness=적시성. 최신인 정도
consistency=일관성. 어디서나 값이 같은 정도
rehost=리호스트. 변경 없이 그대로 옮기기
lift and shift=그대로 들어서 옮기기. rehost와 같은 뜻
replatform=리플랫폼. 조금 개선하면서 옮기기
refactor=리팩터링. 코드를 바꿔서 옮기기
reimagine=재구상. 처음부터 새로 만들기
retire=폐기. 더 이상 쓰지 않고 없애기
retain=유지. 옮기지 않고 그대로 두기
virtual machine=가상 머신(VM). 소프트웨어로 만든 컴퓨터
container=컨테이너. 앱과 필요한 것을 묶은 가벼운 실행 단위
microservices=마이크로서비스. 앱을 작은 서비스로 나눈 구조
serverless=서버리스. 서버 관리를 신경 쓰지 않는 방식
Kubernetes=쿠버네티스. 컨테이너를 배포하고 관리하는 도구
Compute Engine=가상 머신을 만드는 서비스. 제어권이 가장 많음
Google Kubernetes Engine=관리형 쿠버네티스 서비스
GKE=관리형 쿠버네티스 서비스
Cloud Run functions=이벤트가 생기면 작은 코드를 실행하는 서비스
Cloud Run=컨테이너를 서버 관리 없이 실행하는 서비스
Spot VMs=스팟 VM. 싸지만 언제든 회수될 수 있는 가상 머신
autoscaling=자동 확장. 서버 수를 자동으로 조절
load balancing=부하 분산. 트래픽을 여러 서버에 나누기
API=프로그램끼리 대화하는 통로
Apigee API Management=API를 공개, 관리, 수익화하는 플랫폼
Apigee=API를 공개, 관리, 수익화하는 플랫폼
phishing=피싱. 가짜 메일로 속여 정보를 빼내는 공격
ransomware=랜섬웨어. 파일을 잠그고 돈을 요구하는 공격
cryptomining=남의 컴퓨터로 몰래 암호화폐를 채굴하는 공격
distributed denial-of-service=분산 서비스 거부. 트래픽을 퍼부어 마비시키는 공격
DDoS=트래픽을 퍼부어 마비시키는 공격
prompt injection=프롬프트 인젝션. AI를 속이는 명령을 끼워 넣는 공격
least privilege=최소 권한. 꼭 필요한 권한만 주는 원칙
authentication=인증. 누구인지 확인
authorization=인가. 무엇을 해도 되는지 확인
auditing=감사. 무엇을 했는지 기록하고 확인
encryption=암호화
misconfiguration=잘못된 설정
threat intelligence=위협 인텔리전스. 공격자와 위협에 대한 정보
Google Threat Intelligence=사이버 위협 정보를 제공하는 구글 서비스
Confidential Computing=처리 중인 데이터까지 암호화하는 기술
Cloud Armor=DDoS와 웹 공격을 막는 서비스
Model Armor=AI의 프롬프트와 응답을 검사해 지키는 서비스
Security Command Center=구글 클라우드의 위험과 잘못된 설정을 찾는 곳
Sensitive Data Protection=민감한 정보를 찾아 가리는 서비스
Identity-Aware Proxy=신원과 상황을 확인해 앱 접근을 허용하는 서비스
Certificate Manager=보안 인증서를 관리하는 서비스
Cloud VPN=인터넷 위에 만든 암호화된 연결 통로
Cloud Interconnect=회사와 구글을 잇는 전용 회선
VPN=암호화된 가상 사설망
capital expenditure=자본 지출(CapEx). 장비를 미리 사는 돈
operational expenditure=운영 지출(OpEx). 쓴 만큼 내는 돈
total cost of ownership=총소유비용(TCO). 구매부터 운영까지 드는 전체 비용
TCO=총소유비용. 구매부터 운영까지 드는 전체 비용
budget threshold rule=예산 임계값 규칙. 지출이 기준에 닿으면 알림
resource quota policies=리소스 할당량 정책. 사용량 자체를 제한
resource hierarchy=리소스 계층 구조. 조직 > 폴더 > 프로젝트 > 리소스
service level objective=서비스 수준 목표(SLO). 내부 목표
service level agreement=서비스 수준 계약(SLA). 고객과의 약속
service level indicator=서비스 수준 지표(SLI). 실제 측정값
SLO=서비스 수준 목표. 내부 목표
SLA=서비스 수준 계약. 고객과의 약속
SLI=서비스 수준 지표. 실제 측정값
high availability=고가용성. 멈추지 않고 계속 쓸 수 있는 성질
resilience=복원력. 고장이 나도 버티고 회복하는 힘
redundant=예비로 하나 더 둔, 중복된
Cloud Trace=요청이 어디서 느려지는지 추적하는 도구
Cloud Profiler=코드의 CPU와 메모리 사용을 분석하는 도구
Cloud Logging=로그(기록)를 모으는 서비스
Cloud Monitoring=상태 지표를 지켜보고 알리는 서비스
Error Reporting=오류를 모아 보여 주는 서비스
Cloud Billing reports=클라우드 비용을 보여 주는 보고서
Google Cloud=구글 클라우드
`);

// 일반 단어와 자주 쓰는 표현
const WORDS = parse(`
which=어떤, 어느|what=무엇|who=누구|why=왜|how=어떻게|when=~할 때|while=~하는 동안|where=어디|that=~라는, 그|this=이, 이것|these=이들|its=그것의|it=그것|their=그들의|them=그들을|they=그들은|there=거기, (있다)|the=그 (특정한 것)|a=하나의|an=하나의|and=그리고|or=또는|but=하지만|so=그래서|if=만약|than=~보다|as=~로서, ~만큼|at=~에|in=~안에|on=~위에|of=~의|for=~을 위해|from=~로부터|to=~에게, ~하기 위해|with=~와 함께, ~로|without=~없이|by=~로, ~에 의해|into=~안으로|across=~전체에 걸쳐|between=~사이에|through=~을 통해|during=~동안|before=~전에|after=~후에|inside=~안에|within=~이내에, ~안에|about=~에 대해|not=~아니다|no=없는|do=하다|does=하다|did=했다|is=~이다|are=~이다|be=~이다, 되다|has=가지다|have=가지다|had=가졌다|can=~할 수 있다|will=~할 것이다|would=~할 것이다|should=~해야 한다|must=반드시 ~해야 한다
at the same time=동시에|at any time=언제든지|even if=~하더라도|as much as possible=가능한 한 많이|instead of=~대신에|rely on=~에 의존하다|relying on=~에 의존하는 것|over=~에 대한, ~위에|also=또한|were=~이었다|the rest of=~의 나머지|less than=~보다 적은|less than once a year=1년에 한 번 미만|such as=~와 같은|each time=~할 때마다|so that=~하도록|not anymore=더 이상 ~않다|in real time=실시간으로|real time=실시간|compared with=~와 비교해서|speed up=속도를 높이다|give away=넘겨주다, 내주다|giving away=넘겨주기|sign in=로그인하다|signs in=로그인하다|based on=~에 기반한|set up=설정하다|turn off=끄다|pass through=~을 거쳐 가다|passes through=~을 거쳐 가다|scale to zero=0으로 줄이다(안 쓰면 비용 없음)|from the beginning=처음부터|best fit=가장 알맞은 것|fits best=가장 잘 맞다|first draft=초안|ready-made=이미 완성된|data center=데이터 센터(서버를 모아 둔 건물)|operating system=운영체제(윈도우, 리눅스 등)|operating systems=운영체제들|service model=서비스 모델|data quality=데이터 품질|domain name=도메인 이름(웹 주소)|web browser=웹 브라우저|call center=콜센터|customer support=고객 지원|credit card=신용카드|work from home=재택근무하다|access policy=접근 정책|business user=현업 사용자(개발자가 아닌 직원)|batch job=일괄 작업(모아서 한 번에 처리)|purchase history=구매 기록|loan=대출|hard disk drive=하드 디스크|subsea cable=해저 케이블|language model=언어 모델
statement=문장, 설명|best=가장 좋은, 가장 잘|describe=설명하다|use=사용하다|new=새로운|technology=기술|change=바꾸다|business=사업, 기업|operate=운영하다|deliver=제공하다, 전달하다|value=가치|move=옮기다|all=모든|paper=종이|document=문서|single=하나의|digital=디지털의|folder=폴더|buy=사다|faster=더 빠른|fast=빠른|server=서버|existing=기존의|data=데이터|center=센터|replace=대체하다|every=모든|employee=직원|automated=자동화된|automatically=자동으로|software=소프트웨어
online=온라인의|store=저장하다; 가게|very=매우|high=높은|traffic=트래픽(접속량)|holiday=휴일, 연휴|sale=판매, 세일|sales=판매, 매출|low=낮은|rest=나머지|year=해, 년|cloud=클라우드|benefit=이점, 장점|help=돕다|pay=지불하다|only=오직, ~만|resource=리소스, 자원|need=필요로 하다|needed=필요한|physical=물리적인|ownership=소유|open=여는, 개방된|standard=표준
company=회사|worried=걱정하는|approach=방식, 접근법|reduce=줄이다|risk=위험|choose=선택하다|platform=플랫폼|built=만들어진|build=만들다|sign=서명하다|longer=더 긴|contract=계약|one=하나|provider=제공 업체|proprietary=독점의, 자사 전용의|file=파일|format=형식|keep=유지하다, 보관하다|application=애플리케이션(앱), 신청
bank=은행|some=일부의|system=시스템|own=자신의; 소유하다|want=원하다|run=실행하다|connect=연결하다|two=둘|model=모델|fit=맞다|public=공개된, 퍼블릭|private=사설의, 비공개의|service=서비스|another=또 다른|same=같은|time=시간|called=~라고 불리는|call=전화; 부르다|computing=컴퓨팅
user=사용자|Asia=아시아|Europe=유럽|European=유럽의|say=말하다|website=웹사이트|host=호스트, (서버에) 올려 운영하다|respond=응답하다|slowly=느리게|slow=느린|action=조치, 행동|most=가장, 대부분|directly=직접적으로|serve=제공하다|closer=더 가까운|domain=도메인|name=이름|add=추가하다|more=더 많은|storage=저장 공간, 저장|colder=더 차가운, 덜 자주 쓰는|class=등급, 종류
stay=유지하다|available=사용할 수 있는|even=심지어|fail=고장 나다, 실패하다|multiple=여러 개의|large=큰|larger=더 큰|increase=늘리다|network=네트워크|shorter=더 짧은
IT=정보 기술|team=팀|full=완전한|control=제어, 통제|maintain=유지 관리하다|maintenance=유지 관리|hardware=하드웨어(장비)|infrastructure=인프라, 기반 시설|developer=개발자|focus=집중하다|write=쓰다, 작성하다|written=글로 쓰인|code=코드|manage=관리하다|small=작은|email=이메일|web=웹|browser=브라우저|installation=설치
example=예, 예시|plan=계획(하다)|complete=완료하다|several=여러 개의|step=단계|reach=도달하다|goal=목표|dashboard=대시보드(현황판)|show=보여 주다|last=지난|month=달, 월|monthly=월별의|database=데이터베이스|customer=고객|address=주소|fixed=고정된|rule=규칙|block=막다|certain=특정한|word=단어
analyze=분석하다|petabytes=페타바이트(1,000테라바이트)|petabyte=페타바이트(1,000테라바이트)|structured=정형의, 정리된|any=어떤 ~도, 아무|product=제품|organization=조직|amount=양|raw=가공하지 않은|original=원래의|include=포함하다|including=~을 포함하여|image=이미지|log=로그, 기록|decide=결정하다|later=나중에|relational=관계형의|following=다음의|unstructured=비정형의|audio=음성|recording=녹음|record=기록; 녹음하다|support=지원|table=표|price=가격|spreadsheet=스프레드시트(엑셀 같은 표)|salary=급여|row=행|order=주문
retailer=소매업체|collect=수집하다|purchase=구매|history=기록, 역사|type=유형|MySQL=MySQL. 널리 쓰이는 관계형 데이터베이스|fully=완전히|managed=관리형의(업체가 관리해 주는)|few=거의 없는, 적은|choice=선택|global=전 세계의|scale=확장하다, 규모를 조절하다|strong=강한|transaction=거래|billion=10억|sensor=센서|reading=측정값|day=날, 하루|volume=양, 규모|hospital=병원|old=오래된|ten=10|expect=예상하다|access=접근(하다)|less=더 적은|once=한 번|lowest=가장 낮은|cost=비용|case=경우|know=알다|often=자주|right=알맞은|feature=기능|explore=탐색하다|wait=기다리다|delivery=배송|receive=받다|event=이벤트(발생한 일)|thousand=천|vehicle=차량|process=처리하다|combination=조합
manual=수동의|detect=감지하다, 탐지하다|fraud=사기|hard=어려운|machine=기계|learning=학습|learn=배우다|pattern=패턴|guarantee=보장하다|prediction=예측|correct=정확한|correctly=올바르게|work=작동하다, 일하다|well=잘|remove=없애다|security=보안|task=작업|description=설명|quarter=분기(3개월)|revenue=매출, 수익|chart=차트|count=세다|number=수, 번호|visitor=방문자|analyst=분석가|little=거의 없는|experience=경험|already=이미|easily=쉽게|custom=맞춤의|object=물체, 객체|read=읽다|text=글, 텍스트|photo=사진|expert=전문가|start=시작하다|quickly=빨리|trained=학습된|train=학습시키다
convert=변환하다|phone=전화|manufacturer=제조업체|recognize=인식하다|unique=고유한|defect=결함|labeled=라벨(정답 표시)이 붙은|limited=제한된, 부족한|expertise=전문성|option=선택지|framework=프레임워크, 틀|create=만들다|deploy=배포하다|AI agent=AI 에이전트. 스스로 일을 수행하는 AI|agent=에이전트(대신 일하는 프로그램)|AI=인공지능|Google-designed=구글이 설계한|specifically=특별히|workload=워크로드(처리할 작업)|dataset=데이터 세트|many=많은|empty=비어 있는|field=항목, 칸|dimension=측면, 차원|main=주된|problem=문제|approve=승인하다|regulator=규제 기관|ask=묻다|rejected=거절된|concept=개념|important=중요한|here=여기서|marketing=마케팅|understand=이해하다|video=영상|content=콘텐츠, 내용|consider=고려하다
leave=떠나다|changing=바꾸기|migration=마이그레이션, 이전|strategy=전략|assessment=평가|find=찾다|nobody=아무도 ~않다|anymore=더 이상|legacy=오래된, 기존의|specific=특정한|setting=설정|give=주다|compared=비교된|share=공유하다|each=각각의|always=항상|hundred=백|cluster=클러스터(서버 묶음)|startup=스타트업|containerized=컨테이너로 만든|zero=0|developers=개발자들|piece=조각|upload=업로드하다|simplest=가장 간단한|research=연구|batch=일괄, 묶음|job=작업, 업무|stopped=중단된|restarted=다시 시작된|compute=컴퓨팅(연산)|much=많은|possible=가능한|extra=추가의|partner=협력사|track=추적하다|usage=사용량|charge=요금을 받다|moving=옮기기
attacker=공격자|attack=공격|send=보내다|fake=가짜의|trick=속이다|password=비밀번호|principle=원칙|follow=따르다|sign-in=로그인|check=확인하다|allowed=허용된|healthcare=의료|encrypted=암호화된|being=~되고 있는|processed=처리된|memory=메모리|offering=제품, 제공 서비스|hit=공격받은, 타격을 입은|protect=보호하다|place=장소, 곳|prioritize=우선순위를 정하다|environment=환경|chatbot=챗봇|screen=검사하다, 걸러내다|prompt=프롬프트(AI에 주는 입력)|response=응답|harmful=해로운|law=법|require=요구하다|country=국가|mask=가리다|card=카드|home=집|identity=신원|context=상황, 맥락|internal=내부의
usually=보통|spending=지출|shift=옮겨 가다|payment=지불금|finance=재무|manager=관리자|alert=알림|firewall=방화벽|administrator=관리자|apply=적용하다|policy=정책|project=프로젝트|happen=일어나다|inherit=상속받다|deleted=삭제된|ignore=무시하다|set=정하다|design=설계|improve=높이다, 개선하다|critical=매우 중요한|copy=복사본|different=서로 다른|location=위치|whole=전체의|backup=백업|monitoring=모니터링, 감시|night=밤|request=요청|tool=도구|delay=지연
`);

function parse(s) {
  const o = {};
  for (const p of s.trim().split(/[\n|]/)) {
    const i = p.indexOf('=');
    if (i > 0) o[p.slice(0, i).trim()] = p.slice(i + 1).trim();
  }
  return o;
}

// 소문자 → [원형, 뜻]. 용어가 일반 단어보다 우선한다. 단, 흔한 단어와 겹치는 등급 이름은 대문자일 때만.
const CASED = new Set(['Standard', 'Archive', 'IT']);
const LOOK = new Map();
for (const d of [WORDS, TERMS]) for (const k in d) if (!CASED.has(k)) LOOK.set(k.toLowerCase(), [k, d[k]]);

function lookup(raw) {
  if (CASED.has(raw)) return [raw, TERMS[raw] || WORDS[raw]];
  const w = raw.toLowerCase().replace(/’/g, "'").replace(/'s$|'$/, '');
  const tries = [w];
  const cut = (end, ...adds) => { if (w.endsWith(end)) for (const a of adds) tries.push(w.slice(0, -end.length) + a); };
  cut('s', ''); cut('es', ''); cut('ies', 'y');
  cut('ed', '', 'e'); cut('ied', 'y'); cut('ing', '', 'e');
  const m = w.match(/^(.+?)([a-z])\2(ed|ing)$/);
  if (m) tries.push(m[1] + m[2]);
  for (const t of tries) if (LOOK.has(t)) return LOOK.get(t);
  return null;
}

// 여러 단어로 된 표현을 긴 것부터 먼저 찾고, 나머지는 단어 하나씩.
const esc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const PHRASES = [...LOOK.keys()].filter(k => /[ \-/]/.test(k)).sort((a, b) => b.length - a.length);
const TOKEN = new RegExp(`(?<![\\w-])(?:${PHRASES.map(esc).join('|')})s?(?![\\w-])|[A-Za-z][A-Za-z'’]*`, 'gi');

function tokens(text) {
  const out = [];
  let at = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > at) out.push([text.slice(at, m.index), null]);
    out.push([m[0], lookup(m[0])]);
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push([text.slice(at), null]);
  return out;
}
