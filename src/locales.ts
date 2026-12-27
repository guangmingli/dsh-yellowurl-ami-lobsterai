/** Plugins page text for the 艾米AI找客户 (Ami) connector account, in every language the DSH Web app ships. */
import type { McpAccountCopy } from '@deepseek-ai/dsh-mcp-account'

/** Every language the Web app ships. */
type ShippedText = Readonly<Record<'zh' | 'en' | 'ja' | 'es' | 'fr' | 'de' | 'ru' | 'pt', string>>

/** Pick one string per language. */
const t = (zh: string, en: string, ja: string, es: string, fr: string, de: string, ru: string, pt: string): ShippedText => ({ zh, en, ja, es, fr, de, ru, pt })

/** The account copy passed to `ctx.mcpAccounts.register({ copy: COPY })`. */
export const COPY: McpAccountCopy<ShippedText> = {
  title: t(
    '艾米AI找客户账号', 'Ami account',
    '艾米AI找客户 アカウント', 'Cuenta de Ami', 'Compte Ami', 'Ami-Konto', 'Аккаунт Ami', 'Conta do Ami',
  ),
  connect: t(
    '连接艾米AI找客户', 'Connect Ami',
    '艾米AI找客户 を接続', 'Conectar Ami', 'Connecter Ami', 'Ami verbinden', 'Подключить Ami', 'Conectar Ami',
  ),
  activation: {
    title: t(
      '连接艾米AI找客户账号', 'Connect your Ami account',
      '艾米AI找客户 アカウントを接続', 'Conecte su cuenta de Ami', 'Connectez votre compte Ami',
      'Ami-Konto verbinden', 'Подключите аккаунт Ami', 'Conecte sua conta do Ami',
    ),
    body: t(
      '艾米AI找客户插件已开启。连接你的艾米账号后，就可以在对话中查企业、找客户并导出名单。',
      'The Ami plugin is on. Connect your Ami account to look up Chinese companies, find leads, and export lists in conversations.',
      '艾米AI找客户 プラグインがオンになりました。艾米 アカウントを接続すると、会話の中で企業検索やリード収集、リスト出力ができます。',
      'El complemento de Ami está activado. Conecte su cuenta de Ami para consultar empresas chinas, buscar clientes potenciales y exportar listas en las conversaciones.',
      'Le plugin Ami est activé. Connectez votre compte Ami pour rechercher des entreprises chinoises, trouver des prospects et exporter des listes dans les conversations.',
      'Das Ami-Plugin ist aktiviert. Verbinden Sie Ihr Ami-Konto, um in Unterhaltungen chinesische Unternehmen zu recherchieren, Leads zu finden und Listen zu exportieren.',
      'Плагин Ami включён. Подключите аккаунт Ami, чтобы искать китайские компании, находить клиентов и выгружать списки прямо в беседах.',
      'O plugin Ami está ativado. Conecte sua conta Ami para consultar empresas chinesas, encontrar leads e exportar listas nas conversas.',
    ),
  },
  detail: {
    disconnected: t(
      '连接艾米AI找客户账号后，可以在对话中查企业工商信息与公开联系方式、按地区行业找客户并导出 CSV 名单。',
      'Connect your Ami account to look up company registry details and public contacts, find companies by region and industry, and export CSV lead lists in conversations.',
      '艾米AI找客户 アカウントを接続すると、会話の中で企業の登記情報や公開連絡先を調べ、地域・業種から企業を探し、CSV リストを出力できます。',
      'Conecte su cuenta de Ami para consultar datos registrales y contactos públicos de empresas, buscar empresas por región e industria y exportar listas CSV en las conversaciones.',
      'Connectez votre compte Ami pour consulter les données d’immatriculation et les contacts publics des entreprises, trouver des entreprises par région et secteur, et exporter des listes CSV dans les conversations.',
      'Verbinden Sie Ihr Ami-Konto, um Handelsregisterdaten und öffentliche Kontakte von Unternehmen abzurufen, Unternehmen nach Region und Branche zu finden und CSV-Listen in Unterhaltungen zu exportieren.',
      'Подключите аккаунт Ami, чтобы узнавать регистрационные данные и публичные контакты компаний, искать компании по региону и отрасли и выгружать списки CSV в беседах.',
      'Conecte sua conta Ami para consultar dados cadastrais e contatos públicos de empresas, buscar empresas por região e setor e exportar listas CSV nas conversas.',
    ),
    waitingBrowser: t(
      '已打开艾米AI找客户授权页面。在浏览器中登录并同意授权后，回到这里查看结果。',
      'The Ami authorization page is open. Sign in and approve access in the browser, then come back here to see the result.',
      '艾米AI找客户 の認可ページを開きました。ブラウザーでログインして許可したら、ここに戻って結果を確認してください。',
      'La página de autorización de Ami está abierta. Inicie sesión y apruebe el acceso en el navegador, luego vuelva aquí para ver el resultado.',
      'La page d’autorisation Ami est ouverte. Connectez-vous et approuvez l’accès dans le navigateur, puis revenez ici pour voir le résultat.',
      'Die Ami-Autorisierungsseite ist geöffnet. Melden Sie sich im Browser an und bestätigen Sie den Zugriff, kehren Sie dann hierher zurück, um das Ergebnis zu sehen.',
      'Страница авторизации Ami открыта. Войдите и подтвердите доступ в браузере, затем вернитесь сюда, чтобы увидеть результат.',
      'A página de autorização do Ami está aberta. Entre e aprove o acesso no navegador, depois volte aqui para ver o resultado.',
    ),
    authorizing: t(
      '正在与艾米AI找客户完成授权。', 'Finishing authorization with Ami.',
      '艾米AI找客户 での認可を完了しています。', 'Completando la autorización con Ami.',
      'Finalisation de l’autorisation avec Ami.', 'Die Autorisierung mit Ami wird abgeschlossen.',
      'Завершение авторизации в Ami.', 'Concluindo a autorização com o Ami.',
    ),
    connecting: t(
      '正在连接艾米AI找客户。', 'Connecting to Ami.',
      '艾米AI找客户 に接続しています。', 'Conectando con Ami.',
      'Connexion à Ami en cours.', 'Verbindung mit Ami wird hergestellt.',
      'Подключение к Ami.', 'Conectando ao Ami.',
    ),
    connected: t(
      '可以在对话中直接请 Agent 使用艾米AI找客户，例如「艾米，腾讯科技（深圳）有限公司的联系方式？」',
      'Ask the agent to use Ami directly in a conversation, for example: “Ami, what is the phone number of Tencent Technology (Shenzhen) Co., Ltd.?”',
      '会話の中でエージェントに 艾米AI找客户 の使用を直接依頼できます。例：「艾米、テンセントテクノロジー（深セン）の連絡先は？」',
      'Pida al agente que use Ami directamente en una conversación, por ejemplo: «Ami, ¿cuál es el contacto de Tencent Technology (Shenzhen) Co., Ltd.?»',
      'Demandez à l’agent d’utiliser Ami directement dans une conversation, par exemple : « Ami, quels sont les contacts de Tencent Technology (Shenzhen) Co., Ltd. ? »',
      'Bitten Sie den Agenten, Ami direkt in einer Unterhaltung zu verwenden, zum Beispiel: „Ami, wie lauten die Kontaktdaten von Tencent Technology (Shenzhen) Co., Ltd.?“',
      'Попросите агента использовать Ami прямо в беседе, например: «Ami, какие контакты у Tencent Technology (Shenzhen) Co., Ltd.?»',
      'Peça ao agente que use o Ami diretamente em uma conversa, por exemplo: “Ami, qual é o contato da Tencent Technology (Shenzhen) Co., Ltd.?”',
    ),
    rejected: t(
      '艾米AI找客户不再接受当前授权，请重新连接。', 'Ami no longer accepts the current authorization. Connect again.',
      '艾米AI找客户 は現在の認可を受け付けなくなりました。再度接続してください。', 'Ami ya no acepta la autorización actual. Vuelva a conectar.',
      'Ami n’accepte plus l’autorisation actuelle. Reconnectez-vous.', 'Ami akzeptiert die aktuelle Autorisierung nicht mehr. Verbinden Sie erneut.',
      'Ami больше не принимает текущую авторизацию. Подключитесь снова.', 'O Ami não aceita mais a autorização atual. Conecte novamente.',
    ),
    scope: t(
      '当前授权缺少所需权限。重新连接时，请在授权页确认「查询企业信息」与「导出名单」权限。',
      'The current authorization lacks required permissions. Confirm company lookup and list export access on the authorization page when you connect again.',
      '現在の認可には必要な権限が不足しています。再度接続するときに、認可ページで企業情報の照会とリスト出力の権限を確認してください。',
      'A la autorización actual le faltan permisos necesarios. Confirme el acceso de consulta de empresas y exportación de listas en la página de autorización al volver a conectar.',
      'L’autorisation actuelle ne dispose pas des permissions requises. Confirmez l’accès à la recherche d’entreprises et à l’export de listes sur la page d’autorisation lors de la reconnexion.',
      'Der aktuellen Autorisierung fehlen erforderliche Berechtigungen. Bestätigen Sie auf der Autorisierungsseite beim erneuten Verbinden den Zugriff auf Unternehmensauskunft und Listenexport.',
      'Текущей авторизации не хватает нужных разрешений. При повторном подключении подтвердите на странице авторизации доступ к поиску компаний и выгрузке списков.',
      'A autorização atual não tem as permissões necessárias. Confirme o acesso à consulta de empresas e à exportação de listas na página de autorização ao conectar novamente.',
    ),
  },
  signOut: {
    title: t(
      '退出艾米AI找客户登录？', 'Sign out of Ami?',
      '艾米AI找客户 からサインアウトしますか？', '¿Cerrar sesión en Ami?',
      'Se déconnecter d’Ami ?', 'Von Ami abmelden?',
      'Выйти из Ami?', 'Sair do Ami?',
    ),
    body: t(
      '将删除 DSH 保存的艾米AI找客户授权，之后对话中无法使用艾米工具。艾米一侧的授权记录不会自动撤销。',
      'This deletes the Ami authorization DSH saved, so conversations can no longer use Ami tools. The grant on Ami’s side is not revoked automatically.',
      'DSH が保存した 艾米AI找客户 の認可を削除します。以後、会話の中で 艾米 ツールは使用できなくなります。艾米 側の認可は自動では取り消されません。',
      'Se eliminará la autorización de Ami que guardó DSH, por lo que las conversaciones ya no podrán usar las herramientas de Ami. La autorización del lado de Ami no se revoca automáticamente.',
      'Cela supprime l’autorisation Ami enregistrée par DSH : les conversations ne pourront plus utiliser les outils Ami. L’autorisation côté Ami n’est pas révoquée automatiquement.',
      'Dadurch wird die von DSH gespeicherte Ami-Autorisierung gelöscht, sodass Unterhaltungen die Ami-Werkzeuge nicht mehr verwenden können. Die Freigabe auf Ami-Seite wird nicht automatisch widerrufen.',
      'Сохранённая DSH авторизация Ami будет удалена, и беседы больше не смогут использовать инструменты Ami. Разрешение на стороне Ami автоматически не отзывается.',
      'Isso exclui a autorização do Ami salva pelo DSH, e as conversas não poderão mais usar as ferramentas do Ami. A permissão no lado do Ami não é revogada automaticamente.',
    ),
  },
  notice: {
    connected: t(
      '艾米AI找客户已连接', 'Ami connected',
      '艾米AI找客户 を接続しました', 'Ami conectado',
      'Ami connecté', 'Ami verbunden',
      'Ami подключён', 'Ami conectado',
    ),
    signedOut: t(
      '已退出艾米AI找客户', 'Signed out of Ami',
      '艾米AI找客户 からサインアウトしました', 'Sesión de Ami cerrada',
      'Déconnecté d’Ami', 'Von Ami abgemeldet',
      'Выполнен выход из Ami', 'Você saiu do Ami',
    ),
  },
}
