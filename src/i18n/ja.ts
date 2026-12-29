import type { Textos } from './es';

export const ja: Textos = {
    nav: {
        tareas: 'タスク',
        pomodoro: 'ポモドーロ',
        estadisticas: '統計',
        perfil: 'プロフィール',
        iniciarSesion: 'ログイン',
        cerrarSesion: 'ログアウト',
        salirDemo: 'デモを終了',
        abrirMenu: 'メニューを開く',
        bienvenida: 'ようこそ',
        modoClaro: 'ライトモードに切り替え',
        modoOscuro: 'ダークモードに切り替え',
        idioma: '言語',
        codigo: 'GitHub のコード'
    },
    demo: {
        aviso: 'デモを表示しています。データはサンプルで、タブを閉じると消えます。',
        crearCuenta: 'アカウントを作成',
        usuario: 'デモのアライグマ',
        categorias: ['学校', 'プロジェクト', '個人'],
        tareas: [
            'ネットワークの試験勉強をする',
            'データベースの図を完成させる',
            'オペレーティングシステムの第4章を読む',
            'ノートを買う',
            '実験レポートを提出する'
        ]
    },
    inicio: {
        titulo: '勉強熱心なアライグマと一緒に学ぼう',
        texto: 'タスクを書き出し、25分ずつ集中して、連続記録を伸ばしましょう。アライグマがあなたの行動に反応します。',
        probarDemo: 'デモを試す',
        irATareas: 'タスクを見る',
        sinCuenta: 'デモにアカウントは不要です。',
        comoFunciona: 'ポモドーロ・テクニックの使い方',
        pasos: [
            { titulo: 'タスクを1つ選ぶ', texto: '1つだけ。ほかはリストで待っています。' },
            { titulo: '25分集中する', texto: 'アライグマも本から目を離さず、一緒に読書します。' },
            { titulo: '5分休む', texto: 'アライグマが本を置けるなら、あなたも休めます。' },
            { titulo: '4回ごとに15分休む', texto: 'アプリが数えてお知らせします。' }
        ],
        rachaTitulo: '明日も来ないと、しょんぼりします',
        rachaTexto:
            '1日1回以上ポモドーロを終えると連続記録が伸びます。途切れても、1回終えればまた元気になります。'
    },
    mapache: {
        normal: '落ち着いたアライグマ',
        concentrado: '読書に集中するアライグマ',
        dormido: '眠っているアライグマ',
        feliz: 'お祝いするアライグマ',
        triste: '悲しそうなアライグマ',
        pausado: 'トマトを持って待つアライグマ',
        biblioteca: '窓と地球儀と緑のランプのある書斎で、アライグマが本を読んでいる'
    },
    pomodoro: {
        titulo: 'ポモドーロタイマー',
        tipoSesion: 'セッションの種類',
        modos: {
            'trabajo': '作業',
            'descanso corto': '短い休憩',
            'descanso largo': '長い休憩'
        },
        frases: {
            hoy: '今日は何に取り組む？',
            leyendo: 'しーっ…読書中です。',
            descansando: 'ゆっくり休んで。起こしてあげるから。',
            pausado: 'トマトは見ておくよ。続ける？',
            terminoTrabajo: 'よくできました！休憩の時間です。',
            terminoDescanso: '休憩はおしまい。もう1回やる？',
            respiro: 'ひと息つく？',
            rachaRota: '連続記録が途切れちゃった。また始める？'
        },
        tarea: 'タスク',
        sinTarea: 'タスクなし',
        iniciar: '開始',
        iniciando: '開始中…',
        iniciarDescanso: '休憩を開始',
        pausar: '一時停止',
        continuar: '再開',
        cancelar: 'キャンセル',
        avisarme: '終わったら通知する',
        ciclo: '現在のサイクル',
        progreso: (n) => `長い休憩まで：4回中${n}回完了`,
        cicloCompleto: '4回達成！長い休憩の時間です。',
        racha: (n) => `${n}日連続で勉強しています。`,
        sinRacha: 'ポモドーロを1回終えて、連続記録を始めましょう。',
        ultimas: '最近のセッション',
        sinSesiones: 'ここにセッションが表示されます。',
        cargando: '読み込み中…',
        sesion: (modo, minutos) => `${modo}・${minutos}分`,
        estatus: {
            activo: '進行中',
            pausado: '一時停止中',
            completado: '完了',
            cancelado: 'キャンセル済み'
        },
        quedan: (reloj) => `ポモドーロ、残り ${reloj}`,
        enPausa: '一時停止中'
    },
    avisos: {
        trabajoTitulo: 'ポモドーロ終了！',
        trabajoTexto: 'アライグマが「休憩していいよ」と言っています。',
        descansoTitulo: '休憩はおしまい',
        descansoTexto: 'アライグマはもう本を開いています。続ける？'
    },
    tareas: {
        titulo: 'マイタスク',
        cargando: 'タスクを読み込み中…',
        reintentar: '再試行',
        terminadas: '完了',
        vacio: '最初のタスクを追加して始めましょう。',
        todoListo: '残っているタスクはありません。',
        pomodoros: (n) => `ポモドーロ ${n}回`,
        completar: (t) => `「${t}」を完了にする`,
        reabrir: (t) => `「${t}」を未完了に戻す`,
        categoriaDe: (t) => `「${t}」のカテゴリー`,
        subir: (t) => `「${t}」を上に移動`,
        bajar: (t) => `「${t}」を下に移動`,
        enfocar: 'ポモドーロを始める',
        enfocarEn: (t) => `「${t}」のポモドーロを始める`,
        eliminar: '削除',
        eliminarTarea: (t) => `「${t}」を削除`,
        eliminada: 'タスクを削除しました',
        nueva: '新しいタスク',
        queHacer: '何をしますか？',
        agregar: 'タスクを追加',
        guardando: '保存中…',
        agregarImagen: '画像を追加',
        faltaTitulo: 'やることを入力してください',
        imagenGrande: '画像は5 MB以下にしてください'
    },
    categorias: {
        categoria: 'カテゴリー',
        ninguna: 'カテゴリーなし',
        todas: 'すべて',
        nueva: '新しいカテゴリー',
        nombre: '名前',
        color: '色',
        colores: ['青', '緑', 'オレンジ', 'ピンク', '紫', 'グレー'],
        crear: 'カテゴリーを作成',
        eliminar: 'カテゴリーを削除',
        confirmar: (c) => `カテゴリー「${c}」を削除しますか？タスクは残ります。`,
        eliminada: 'カテゴリーを削除しました'
    },
    estadisticas: {
        cargando: '統計を読み込み中…',
        periodo: '期間',
        ultimosDias: (n) => `過去${n}日間`,
        racha: (n) => `${n}日連続`,
        sinRacha: '連続記録はまだありません',
        resumen: (dias, n, tiempo) =>
            `過去${dias}日間でポモドーロを${n}回終えました。勉強時間は${tiempo}です。`,
        sinPomodoros: (dias) => `過去${dias}日間に終えたポモドーロはありません。`,
        porDia: '1日の勉強時間',
        porTarea: 'ポモドーロの多いタスク',
        verTabla: '表で見る',
        dia: '日付',
        pomodoros: 'ポモドーロ',
        tiempo: '時間',
        horas: '時間',
        minutos: '分',
        espacio: ''
    },
    perfil: {
        titulo: 'プロフィール',
        descripcion: 'プロフィール情報の確認と変更ができます',
        cargando: 'プロフィールを読み込み中…',
        correo: 'メールアドレス',
        nombre: '名前',
        escribeNombre: '名前を入力',
        control: '学籍番号',
        escribeControl: '学籍番号を入力',
        guardar: '変更を保存',
        guardado: 'プロフィールを更新しました',
        nombreCorto: '名前は2文字以上で入力してください',
        controlInvalido: '学籍番号は8桁の数字で入力してください',
        preparando: '机を準備しています…'
    },
    errores: {
        cargarTareas: 'タスクを読み込めませんでした。',
        crearTarea: 'タスクを作成できませんでした。',
        actualizarTarea: 'タスクを更新できませんでした。',
        eliminarTarea: 'タスクを削除できませんでした。',
        guardarOrden: '並び順を保存できませんでした。',
        cargarCategorias: 'カテゴリーを読み込めませんでした。',
        crearCategoria: 'カテゴリーを作成できませんでした。',
        eliminarCategoria: 'カテゴリーを削除できませんでした。',
        iniciarSesion: 'ポモドーロを開始できませんでした。',
        actualizarSesion: 'ポモドーロを更新できませんでした。',
        cargarHistorial: '履歴を読み込めませんでした。ページを再読み込みしてください。',
        cargarEstadisticas: '統計を読み込めませんでした。',
        crearUsuario: 'ユーザーを作成できませんでした。',
        cargarPerfil: 'プロフィールを読み込めませんでした。ページを再読み込みしてください。',
        actualizarPerfil: 'プロフィールを更新できませんでした。'
    }
};
