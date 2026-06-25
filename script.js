const fileSystem = {
  root: {
    title: "我的云盘",
    items: [
      {
        id: "user-guide",
        kind: "text",
        name: "用户指南",
        contentHtml: `
          <h1>用户指南</h1>
          <p>欢迎使用本系统网盘。为保障数据安全与正常使用，请阅读以下说明。</p>
          <h2>基本操作</h2>
          <ul>
            <li>单击文件夹可进入对应目录。</li>
            <li>单击文件可查看文件内容或相关信息。</li>
            <li>使用返回功能或点击顶部导航栏对应目录可返回上级目录。</li>
            <li>部分目录因权限限制需要验证后方可访问。</li>
          </ul>
          <h2>文件夹类型说明</h2>
          <h3>普通文件夹</h3>
          <p>普通文件夹无访问限制，可直接单击打开并浏览其中内容。</p>
          <h3>上锁文件夹</h3>
          <p>上锁文件夹受密码保护。仅支持四位数字密码，打开时需输入对应的四位数字密码，验证通过后方可访问。</p>
          <h3>隐藏文件夹</h3>
          <p>隐藏文件夹默认不显示在目录列表中。</p>
          <p>访问隐藏文件夹需按以下步骤操作：</p>
          <ol>
            <li>在“设置”页面启用“显示隐藏文件夹”功能；</li>
            <li>隐藏文件夹将显示在目录列表中；</li>
            <li>输入隐藏文件夹对应密码；</li>
            <li>验证成功后，即可访问隐藏文件夹。</li>
          </ol>
          <p>隐藏文件夹密码支持数字、英文字母及其组合，不限制密码长度。</p>
          <h2>注意事项</h2>
          <ul>
            <li>请妥善保管各类密码信息。</li>
            <li>连续多次输入错误密码可能导致临时访问限制。</li>
            <li>未经授权，请勿尝试访问不属于本人权限范围内的文件和目录。</li>
          </ul>`,
      },
      {
        id: "user-guide-gibberish",
        kind: "text",
        name: "乱码恢复助手使用说明",
        contentHtml: `
          <h1>乱码恢复助手使用说明</h1>
          <p>欢迎使用乱码恢复助手。</p>
          <h2>基本操作</h2>
          <ul>
            <li>将乱码内容粘贴到输入框中，单击恢复按钮即可恢复乱码。</li>
            <li>注意：恢复后的文本可能不完全准确，建议人工校对。</li>
            <li>根据乱码类型不同，恢复效果也会有所差异。一些乱码文本可能无法恢复。</li>
          </ul>`,
      },
      {
                id: "gibberish-recovery-helper",
                kind: "tool",
                name: "乱码恢复助手",
                iconType: "exe",
                toolType: "gibberishRecover",
                mappings: {
                  "æ™“æ²³å±±": "晓河山",
                  "å›¾ä¹¦é¦†": "图书馆",
                  "æˆ‘çˆ±æµ·é™¢": "一生一世海院人",
                  "å¢“ç¢‘": "墓碑",
                  "ä¹±åŸ": "乱坟",
                  "å›¾���†ä¹±åŸ‘çˆ±æ銝剜��皜祈ä¹¦é¦岫撠舘⏛": "隐藏文件夹PW：hfls666",
                  "å›¾���†ä¹±åŸ譁�ｭ怜喧縺代＠縺ｦ縺�※縲√≧繧上Γ繝ｳ繝峨￥縺輔→縺ｪ縺｣縺溘％縺ｨ縺ゅｊ縺ｾ縺帙ｓ縺�?": "/system.hfls.edu/legacy_sync_cache",
                },
              },
      {
        id: "docs",
        kind: "folder",
        name: "我的文档",
        children: [
          {
            id: "school-introduction",
            kind: "text",
            name: "学校简介",
            contentHtml: `
              <h1>学校简介</h1>
              <p>海州法律社会科学学院（Haizhou Faculty of Law and Social Sciences，HFLS）是一所以法学、社会科学为特色，多学科协调发展的综合性高等教育机构。学院秉承“明法致公、求真笃行”的办学理念，坚持立德树人根本任务，致力于培养具有国际视野、社会责任感和创新精神的高素质人才。</p>
              <p>学院历史悠久，将于明年2027年迎来建校65周年。学院设有法学、社会学、公共管理、传播学等多个教学与研究方向，构建了理论与实践相结合的人才培养体系。学院高度重视学术研究与社会服务，积极推进校地合作、产学研协同发展，不断提升教学质量与科研水平。</p>
              <p>近年来，学院持续加强师资队伍建设，完善教学科研平台，积极开展国内外学术交流与合作，为学生提供多元化的发展机会。学院毕业生广泛活跃于政府机关、司法机构、企事业单位、新闻媒体及社会组织等领域，受到社会各界的广泛认可。</p>
              <p>面向未来，海州法律社会科学学院将继续坚持内涵式发展道路，努力建设特色鲜明、具有较高学术影响力和社会贡献度的现代化高等院校。</p>`,
          },
          {
            id: "library-introduction-and-rules",
            kind: "text",
            name: "校图书馆简介及守则",
            contentHtml: `
              <h1>校图书馆简介</h1>
              <img class="document-image" src="./assets/图书馆照片.png" alt="图书馆照片" />
              <p>海州法律社会科学学院图书馆是学院重要的教学科研服务机构和文献信息资源中心，承担着文献保障、学术支持、文化育人等重要职能。图书馆建筑共三层，功能布局科学合理，集馆藏阅览、学习研究、信息服务于一体，为全校师生提供良好的学习与研究环境。</p>
              <p>图书馆坚持“服务教学、服务科研、服务师生”的宗旨，持续加强馆藏资源建设，不断完善纸质文献与数字资源体系，逐步形成以法学、社会科学等学科领域为特色的馆藏结构。馆内设有阅览区、自习区及电子资源服务区等功能空间，能够满足师生日常学习、学术研究和信息检索等多方面需求。</p>
              <p>图书馆始终秉持以人为本、读者至上的服务理念，积极推进智慧图书馆建设，持续提升资源保障能力和服务水平，为学院人才培养、学科建设和学术创新提供有力支撑。</p>
              <h2>图书馆守则照片</h2>
              <img class="document-image" src="./assets/图书馆守则照片.png?v=202606222056" alt="图书馆守则照片" />`,
          },
          {
            id: "resume",
            kind: "text",
            name: "个人简历（最新版）（修改中）",
            contentHtml: `
              <h1>个人简历</h1>
              <h2>基本信息</h2>
              <dl class="resume-list">
                <div><dt>姓名：</dt><dd>徐婕</dd></div>
                <div><dt>性别：</dt><dd>女</dd></div>
                <div><dt>学历：</dt><dd>本科在读</dd></div>
                <div><dt>学校：</dt><dd>海州法律社会科学学院</dd></div>
                <div><dt>专业：</dt><dd>新闻与传播</dd></div>
                <div><dt>电子邮箱：</dt><dd>有时间得注册一个不是qq邮箱的。。。</dd></div>
              </dl>
              <hr />
              <h2>教育经历</h2>
              <p><strong>海州法律社会科学学院</strong><br />本科在读（2022年9月—至今）</p>
              <ul>
                <li>主修法学与社会科学相关课程</li>
                <li>具备良好的文字表达、信息整理与采访沟通能力</li>
              </ul>
              <hr />
              <h2>校园经历</h2>
              <p><strong>大学简报社 社员</strong><br />2022年10月—至今</p>
              <p>主要工作内容：</p>
              <ul>
                <li>参与校园新闻选题策划与采访工作</li>
                <li>独立完成教师、学生及校园活动相关采访任务</li>
                <li>撰写新闻稿件、人物专访及活动报道</li>
                <li>协助简报社进行稿件编辑、内容校对及排版整理</li>
                <li>参与校园文化活动宣传报道工作</li>
              </ul>
              <hr />
              <h2>专业技能</h2>
              <ul>
                <li>新闻采访与信息收集能力</li>
                <li>熟练使用各类办公软件（Word、Excel、PowerPoint）</li>
              </ul>
              <hr />
              <h2>自我评价</h2>
              <p>责任心强，工作认真细致，具备较好的文字表达与信息整理能力。在大学简报社工作期间积累了采访、写作及编辑经验，能够独立完成新闻采写任务，具有良好的团队协作意识和学习能力。</p>
              <p>得早点把这次的专题调查写完才能稍微让简历丰富一点。。。怎么找个工作这么难啊啊啊啊啊啊啊</p>`,
          },
          {
            id: "untitled-note",
            kind: "text",
            name: "未命名笔记",
            contentHtml: `<p>好像查到了一些不大适合公开的内容，以防万一先把一部分调查资料放在上锁文件夹里了，四位数字密码是我最爱的她的出生年份</p>`,
          },
        ],
      },
      {
        id: "pictures",
        kind: "folder",
        name: "图片",
        children: [
          {
            id: "library-photo",
            kind: "image",
            name: "图书馆照片.png",
            src: "./assets/图书馆照片.png",
            alt: "图书馆照片",
          },
          {
            id: "library-rules",
            kind: "image",
            name: "图书馆守则照片.png",
            src: "./assets/图书馆守则照片.png?v=202606222056",
            alt: "图书馆守则照片",
          },
        ],
      },
      {
        id: "music",
        kind: "folder",
        name: "音乐",
        children: [
          {
            id: "damaged-audio",
            kind: "text",
            name: "采访素材收音.mp3",
            content: "文件已损坏",
            iconType: "audio",
          },
        ],
      },
      {
        id: "video",
        kind: "folder",
        name: "视频",
        children: [
          {
            id: "damaged-video",
            kind: "text",
            name: "采访素材视频.mp4",
            content: "文件已损坏，无法播放",
            iconType: "video",
          },
        ],
      },
      {
        id: "private-work",
        kind: "lockedFolder",
        name: "上锁文件夹",
        password: "1962",
        children: [
          {
            id: "application-form",
            kind: "text",
            name: "选题立项申请表",
            contentHtml: `
              <h1>海州法律社会科学学院校报编辑部</h1>
              <h2 style="text-align:center;font-size:20px;font-weight:normal;margin-top:0;"> 专题选题策划案 </h2>
              <br> <p> <strong>选题名称：</strong>《图书馆闹鬼事件调查》 
              </p> 
              <p> 
              <strong>申请部门：</strong>校报编辑部采访组 </p> 
              <p> <strong>拟定日期：</strong>2026年5月17日 </p> 
              <p> <strong>申请人：</strong>徐婕 </p> 
              <hr>
              <h3>一、选题背景</h3>
              <p> 校园论坛、表白墙及学生群聊中有关于“图书馆闹鬼”的讨论层出不穷。相关内容在学生群体中传播较广，且有多个不同版本的传闻。为了解事件来源及传播情况，编辑部计划开展前期采访调查工作。 </p>
              
              <div class="section">
                <h3>二、调查目的</h3>
                <ol>
                    <li>核实传闻是否存在可信目击证据；</li>
                    <li>了解相关传闻的传播过程；</li>
                    <li>收集学生对于事件的认知情况；</li>
                    <li>评估该事件是否具备进一步报道价值。</li>
                </ol>
            </div>

            <div class="section">
                <h3>三、采访对象（拟）</h3>
                <ul>
                    <li>图书馆自习学生</li>
                    <li>图书馆勤工助学学生</li>
                    <li>图书管理员</li>
                    <li>保安及后勤人员</li>
                </ul>
            </div>

            <div class="section">
                <h3>四、采访重点</h3>
                <ul>
                    <li>是否存在直接目击者；</li>
                    <li>信息最初来源；</li>
                    <li>传闻传播渠道；</li>
                    <li>图书馆实际管理情况。</li>
                </ul>
            </div>

            <div class="section">
                <h3>五、前期采访情况</h3>

                <p>
                    调查采访组于5月上旬对部分曾在论坛、表白墙及社交平台转载相关传言的学生进行了访谈。
                    采访对象均表示自己并非直接目击者，相关信息主要来源于同学转述、网络帖子或聊天记录。
                </p>

                <p>
                    在采访过程中发现，不同受访者对于所谓图书馆内出现的异常描述差异较大。
                    有学生称曾听说有人在夜间看到“人头马面兽”样貌的黑影（但在追问之下表示并不知道什么是所谓“人头马面兽”）；
                    也有学生表示流传最广的版本是一名年轻女性形象的“女鬼”；
                    部分受访者听到的传闻则是闭馆后图书馆窗口有成年男性的身影；
                    另有少数学生提到图书馆曾经出现过“婴儿鬼”或婴儿哭声。
                </p>

                <p>
                    总体来看，各版本之间缺乏一致性，人物形象、出现地点及时间均存在明显差异。
                    采访过程中未发现能够提供具体时间、地点及可验证证据的直接目击者，
                    相关内容主要表现为学生群体中的传闻传播现象。
                </p>
            </div>

            <div class="section">
                <h3>六、初步调查结论</h3>

                <p>
                    经整理现有采访记录，暂未发现可靠的一手目击证据，
                    需要进一步进行走访调查。
                </p>
            </div>

            <div class="section">
                <h3>七、指导教师审核意见</h3>

                <p>□ 同意立项</p>
                <p>□ 修改后重新提交</p>
                <p>☑ 不予立项</p>

                <h4>审核意见：</h4>

                <blockquote style="border-left:4px solid #999;padding-left:15px;margin-left:0;">
                    迷信内容不能作为正式报道选题。<br>
                    建议调整方向，研究网络谣言形成机制等内容。
                </blockquote>

                <div class="signature">
                    <p>指导教师签字：________________________</p>
                    <p>审核日期：________________________</p>
                </div>
            </div>

            </body>
            </html>
              `,
          },
          {
            id: "reference-folder",
            kind: "folder",
            name: "参考文件",
            children: [
              {
                id: "reference-picture",
                kind: "image",
                name: "参考照片",
                src: "./assets/公墓照片.png",
                alt: "参考照片",
              },
              {
                id: "xiaoheshan-local-legend",
                kind: "text",
                name: "晓河山本地传说",
                contentHtml: `
                  <h1>晓河山本地传说</h1>
                  <p>海州人都知道，晓河山这一带的老故事不少。白天看上去只是普普通通一片山坡，树木、旧路、围墙，没什么特别。可要是问起附近住得久的人，十有八九都会告诉你：那地方坟多。</p>
                  <p>晓河山早些年并不是现在这副样子。山坡背阴，土层厚，周边散着不少无主坟、乱坟和迁不走的旧墓。那时候附近晚上很少有人经过。</p>
                  <p>后来这一片开始规划建设大学。照理说，学校选址讲究交通、地块和发展空间，怎么会偏偏选在这样的地方？坊间流传的说法是：学校人气重，年轻人多，读书声、灯光、脚步声日夜不断，正好可以把山上的阴气压住。</p>
                  <p>更让人毛骨悚然的是，校园里最重要的那栋建筑，据说在设计时还特地修成了近似墓碑的形状。远远看过去不像一般楼房，反倒像一块立在山前的巨碑。有人说这是巧合，也有人说这叫“以碑镇山”。</p>
                  <p>当然，学校官方从来没有承认过这些说法。公开资料里不可能把什么“乱坟”“压阴气”写进去。可越是没人明说，传得就越像那么回事。</p>
                  <p>海院学生里还有一种说法：新生刚入学时最好不要在半夜一个人往晓河山方向走，也不要盯着那栋楼的窗户看太久。因为你以为自己看见的是反光，但那可能是山里的旧东西在往外看。</p>
                  <hr> 
                  <p>摘自UB头条新闻</p>
                </p>`,
              },
              {
                id: "library-notification",
                kind: "text",
                name: "关于图书馆信息管理系统调整的通知",
                contentHtml: `
                  <article class="official-notice">
                    <header class="official-notice-head">
                      <p class="official-unit">海州法律社会科学学院图书馆</p>
                      <h1>关于图书馆信息管理系统调整的通知</h1>
                    </header>

                    <p>各位师生：</p>
                    <p>因图书馆旧版信息管理系统运行时间较长，近期访问稳定性持续下降，经研究决定，自即日起原则上停止使用旧版系统，相关业务请优先通过新版图书馆信息管理系统办理。</p>
                    <p>确因工作、学习需要使用旧版系统的，请<span class="notice-red">严格遵守以下要求</span>：</p>

                    <h2>一、请勿通过手动输入网址的方式访问旧版系统</h2>
                    <p>旧版系统仅可通过图书馆官方网站或校内系统提供的<span class="notice-underline">内部链接</span>进入。</p>

                    <h2>二、使用过程中如出现界面错乱、文字乱码、页面闪烁或系统崩溃等情况</h2>
                    <p>请保持当前页面状态，并点击弹出窗口中的“取消”按钮。</p>

                    <h2>三、如出现“OK”“更新”“立即修复”等提示选项</h2>
                    <p><span class="notice-red notice-red-strong">请勿点击</span>。相关操作可能导致旧版系统数据同步异常，进而影响信息管理系统整体运行。</p>

                    <h2>四、旧版系统账号清理工作将持续开展</h2>
                    <p>连续长期未使用的账号可能被系统自动判定为无效账号并删除。确需保留账号的师生，请每月至少登录一次并发布一条有效内容。</p>

                    <h2>五、旧版系统身份验证模块已停止维护</h2>
                    <p>自本通知发布之日起，系统内所有用户名称将统一显示为“一生一世海院人”。该情况属于正常现象，不影响账号实际归属。若您发现系统内存在多个“一生一世海院人”同时在线、同时发帖或同时回复的情况，请勿向管理员反馈。旧版系统用户数量较多，出现上述情况属于正常现象。</p>

                    <hr />
                    <p>请广大师生积极配合系统升级与维护工作，共同维护图书馆信息服务平台安全稳定运行。</p>
                    <footer class="official-signature">
                      <p>海州法律社会科学学院图书馆</p>
                      <p>2025年4月</p>
                    </footer>
                  </article>`,
              },
              {
                id: "gibberish-causes-and-solutions",
                kind: "text",
                name: "乱码出现的原因及应对方式",
                contentHtml: `
                  <article class="gibberish-doc">
                    <h1>乱码出现的原因及应对方式</h1>
                    <p><strong>千度知道精华文章</strong> ｜ <strong>作者</strong> 未知用户</p>
                    <p>乱码通常可分为三类：内容替换型乱码、编码错误型乱码和人工输入型乱码。</p>

                    <h2>一、内容替换型乱码</h2>
                    <p>程序错误读取了本不应显示给用户的系统占位符，并将部分屏蔽内容替换为固定短语后显示在界面中。</p>
                    <h3>特征：</h3>
                    <ul>
                      <li>常用汉字较多；</li>
                      <li>语句相对通顺，但常常逻辑混乱或搭配混乱；</li>
                      <li>内容与当前页面无明显关联；</li>
                      <li>通常不含“�”等特殊符号或数字、英文字母。</li>
                    </ul>
                    <h3>具体案例：</h3>
                    <p><span class="gibberish-example italic">夂箢厂里的集体宿舍人满为患</span><span class="gibberish-punctuation">；</span><span class="gibberish-example italic">喷鼻港是一座繁华的城市</span><span class="gibberish-punctuation">；</span>等等</p>
                    <h3>处理方式：</h3>
                    <p>此类乱码一般无法恢复原始内容，应记录异常信息并停止进一步操作。</p>
                    <hr />

                    <h2>二、编码错误型乱码</h2>
                    <p>由字符编码不一致导致。例如：</p>
                    <h3>特征：</h3>
                    <ul>
                      <li>经常出现“�”字符或其他不常用字符；</li>
                      <li>字符排列无明显语义；</li>
                      <li>多由系统解析错误造成。</li>
                    </ul>
                    <h3>具体案例：</h3>
                    <p><span class="gibberish-example">æ™“æ²³å±±�</span><span class="gibberish-punctuation">; </span><span class="gibberish-example">æˆ‘çˆ±æµ·é™¢</span>；等等</p>
                    <h3>处理方式：</h3>
                    <p>可使用乱码恢复助手或编码转换工具尝试还原。</p>
                    <hr />

                    <h2>三、人工输入型乱码</h2>
                    <p>由用户主动输入形成，并非系统异常。常见于签到、打卡、测试发帖等场景，输入者为了完成发送操作而随意敲击键盘。</p>
                    <p>例如：</p>
                    <h3>特征：</h3>
                    <ul>
                      <li>连续出现字母、数字或常见的特殊符号；</li>
                      <li>具有明显键盘输入痕迹；</li>
                      <li>不符合任何自然语言规律。</li>
                    </ul>
                    <h3>具体案例：</h3>
                    <p><span class="gibberish-example">W（*9*&)£ Ou£Y(</span><span class="gibberish-example italic">hoi237(</span><span class="gibberish-example">!£^$</span><span class="gibberish-punctuation">；</span><span class="gibberish-example">9527</span><span class="gibberish-punctuation">；</span><span class="gibberish-example">十五字十五字十五字十五字十五字</span><span class="gibberish-punctuation">；</span>等等</p>
                    <h3>处理方式：</h3>
                    <p>无需恢复或处理，可直接视为无意义内容。</p>

                    <p class="gibberish-master-line">我已经是乱码大师了！</p>
                    <p class="gibberish-final-line">å›¾���†ä¹±åŸ‘çˆ±æ銝剜��皜祈ä¹¦é¦岫撠舘⏛</p>
                  </article>`,
              },
            ]
          },
        ],
      },
      {
        id: "hidden-folder",
        kind: "hiddenLockedFolder",
        name: "隐藏文件夹",
        password: "hfls666",
        hidden: true,
        children: [
          {
            id: "hidden-note",
            kind: "text",
            name: "未命名.txt",
            content:
              "HFLS曾经把图书馆信息系统作为校内论坛来使用，但新系统没有迁移以前的数据，导致以前的校园传说都得去旧系统里找。。。\n而且旧系统中以前的很多数据已经被删除，只能靠搜索一些关键词来找零碎的信息，我真服了\n有这样的精神，无论做什么我都会成功的。我真是爱海院爱得深沉。。。",
          },
          {
            id: "investigation-reference-material",
            kind: "text",
            name: "调查参考资料",
            contentHtml: `
              <h1>调查参考资料</h1>
              <p>成年人在有饮水、无进食的情况下可以坚持30到70天。由于儿童的新陈代谢率显著高于成人，且体内脂肪与糖原储备较少，其耐受饥饿的能力远比成年人脆弱，通常只能坚持1周左右。</p>
              <p>然而，由于成年人需要承担更多劳动工作，同时成年人会倾向于将食物留给儿童，因此在实际情况中，成年人与儿童共同陷入饥饿场景时，往往是儿童存活下来的情况更多。</p>`,
          },
          {
            id: "admin-office-old-system-notice",
            kind: "text",
            name: "关于禁止访问旧版系统的公告",
            contentHtml: `
              <article class="admin-announcement">
                <p class="admin-category">行政处公告</p>
                <h1>关于禁止访问旧版系统及异常访问行为处置的公告</h1>
                <p class="admin-subtitle">监测到部分账号存在疑似使用爬虫、脚本等电脑程序进行自动打卡的行为</p>
                <div class="admin-meta">
                  <span>海州法律社会科学学院行政处</span>
                  <time datetime="2026-06-23">2026年6月23日 09:30</time>
                </div>

                <p>近日，学校信息系统运行监测模块记录到，个别同学的账号存在非正常访问旧版系统的行为。疑似使用爬虫、脚本、自动点击工具或其他电脑程序进行自动打卡。</p>
                <p>为维护校园信息管理秩序，保障系统数据准确性和账号安全，现就有关事项公告如下。</p>
                <p>一、即日起，所有师生在任何情况下均不得访问旧版系统。不得以测试、补签、恢复记录、确认历史数据、查看异常提示等理由进入旧版系统页面。</p>
                <p>二、严禁使用任何形式的自动化程序访问学校系统。包括但不限于爬虫程序、批量请求脚本、自动打卡工具、模拟登录工具及浏览器插件自动操作。</p>
                <p>三、系统将持续记录异常访问的时间、路径、终端信息及操作间隔。若页面出现无法解释的停留、重复跳转、空白确认框、旧数据回显等情况，请立即关闭页面，不得继续点击或尝试修复。</p>
                <p>四、凡被判定为异常访问的记录，将不再由二级部门单独处理，相关日志会直接汇总报送校长办公室。</p>
                <p>请各单位及时通知所属师生严格遵守本公告要求。行政处将继续对旧版系统相关访问进行监测。</p>
              </article>`,
          },
          {
            id: "legacy-system-portal",
            kind: "tool",
            name: "旧系统入口",
            iconType: "exe",
            toolType: "legacyPortal",
            username: "一生一世海院人",
            userId: "1145141919",
            correctAddress: "/system.hfls.edu/legacy_sync_cache",
            targetUrl: "./pages/librarysystemArchive.html",
          },
          {
            id: "legacy-sync-cache",
            kind: "text",
            name: "legacy_sync_cache.tmp",
            iconType: "cache",
            contentHtml: `
              <article class="cache-log-doc">
                <pre><code>[09:31:22] legacy_check failed
[09:31:24] redirect_link = <span class="copyable-gibberish" title="可复制">å›¾���†ä¹±åŸ譁�ｭ怜喧縺代＠縺ｦ縺�※縲√≧繧上Γ繝ｳ繝峨￥縺輔→縺ｪ縺｣縺溘％縺ｨ縺ゅｊ縺ｾ縺帙ｓ縺�?</span>
[09:31:24] <span class="cache-error-line">invalid address access denied</span></code></pre>
              </article>`,
          },
        ],
      },
    ],
  },
};

const appState = {
  path: ["root"],
  showHidden: false,
  searchQuery: "",
  pendingFolder: null,
  layout: "grid",
};

const fileGrid = document.querySelector("#fileGrid");
const emptyState = document.querySelector("#emptyState");
const itemCount = document.querySelector("#itemCount");
const pathTrail = document.querySelector("#pathTrail");
const rootButton = document.querySelector("#rootButton");
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const fileDialog = document.querySelector("#fileDialog");
const fileDialogTitle = document.querySelector("#fileDialogTitle");
const fileDialogType = document.querySelector("#fileDialogType");
const fileDialogBody = document.querySelector("#fileDialogBody");
const passwordDialog = document.querySelector("#passwordDialog");
const passwordForm = document.querySelector("#passwordForm");
const passwordTitle = document.querySelector("#passwordTitle");
const passwordInput = document.querySelector("#passwordInput");
const passwordError = document.querySelector("#passwordError");
const settingsDialog = document.querySelector("#settingsDialog");
const showHiddenToggle = document.querySelector("#showHiddenToggle");
const layoutButtons = document.querySelectorAll("[data-layout]");
const cloudShell = document.querySelector(".cloud-shell");

function getCurrentFolder() {
  let folder = fileSystem.root;

  for (const id of appState.path.slice(1)) {
    const nextFolder = getFolderItems(folder).find((item) => item.id === id && isFolder(item));
    if (!nextFolder) {
      appState.path = ["root"];
      return fileSystem.root;
    }
    folder = nextFolder;
  }

  return folder;
}

function getFolderItems(folder) {
  return folder.items || folder.children || [];
}

function resetSearch() {
  appState.searchQuery = "";
  searchInput.value = "";
}

function getVisibleItems(folder) {
  const query = appState.searchQuery.trim().toLowerCase();

  return getFolderItems(folder).filter((item) => {
    if (item.hidden && !appState.showHidden) return false;
    if (!query) return true;
    return item.name.toLowerCase().includes(query);
  });
}

function render() {
  const folder = getCurrentFolder();
  const items = getVisibleItems(folder);

  applyFolderTheme();
  fileGrid.innerHTML = items.map(renderItem).join("");
  fileGrid.classList.toggle("list-view", appState.layout === "list");
  emptyState.classList.toggle("hidden", items.length > 0);
  itemCount.textContent = `${items.length} 个项目`;
  renderPathTrail();
}

function applyFolderTheme() {
  cloudShell.classList.toggle("hidden-folder-theme", appState.path.includes("hidden-folder"));
}

function renderPathTrail() {
  if (appState.path.length === 1) {
    pathTrail.innerHTML = "";
    return;
  }

  const segments = [];
  let cursor = fileSystem.root;

  appState.path.slice(1).forEach((id, index) => {
    cursor = getFolderItems(cursor).find((item) => item.id === id);
    if (!cursor) return;
    const pathIndex = index + 1;
    segments.push(`
      <span class="path-divider">/</span>
      <button class="path-segment" type="button" data-path-index="${pathIndex}">${cursor.name}</button>
    `);
  });

  pathTrail.innerHTML = segments.join("");
}

function renderItem(item) {
  const iconType = getIconType(item);

  return `
    <button class="file-tile" type="button" data-item="${item.id}">
      <span class="file-icon-wrap" aria-hidden="true">${getIconSvg(iconType)}</span>
      <span class="file-tile-name">${item.name}</span>
    </button>
  `;
}

function getIconType(item) {
  if (item.iconType) return item.iconType;
  if (item.kind === "folder") return "folder";
  if (item.kind === "lockedFolder") return "locked";
  if (item.kind === "hiddenLockedFolder") return "hidden";
  if (item.kind === "image") return "image";
  if (item.kind === "tool") return "exe";
  return "doc";
}

function getIconSvg(type) {
  const className = `file-icon-svg icon-${type}`;
  const icons = {
    folder: `<svg class="${className}" viewBox="0 0 32 32"><path fill="currentColor" d="M3 9.5A3.5 3.5 0 0 1 6.5 6h7.1l2.8 3H25a4 4 0 0 1 4 4v10.5A3.5 3.5 0 0 1 25.5 27h-19A3.5 3.5 0 0 1 3 23.5v-14Z"/></svg>`,
    locked: `<svg class="${className}" viewBox="0 0 32 32"><path fill="currentColor" d="M3 10a3 3 0 0 1 3-3h7l2.7 3H26a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V10Z"/><path fill="#fff" d="M13 18h1v-2a2 2 0 1 1 4 0v2h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Zm2 0h2v-2a1 1 0 1 0-2 0v2Z"/></svg>`,
    hidden: `<svg class="${className}" viewBox="0 0 32 32"><path fill="currentColor" d="M3 10a3 3 0 0 1 3-3h7l2.7 3H26a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V10Z"/><path fill="#fff" d="M9 18.8c1.8-3 4.1-4.5 7-4.5s5.2 1.5 7 4.5c-1.8 3-4.1 4.5-7 4.5s-5.2-1.5-7-4.5Zm7 2.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z"/></svg>`,
    doc: `<svg class="${className}" viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.5" d="M9 4h10l5 5v19H9z"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.2" d="M13 16h8M13 21h8"/><path fill="currentColor" d="M18 4v7h7"/></svg>`,
    image: `<svg class="${className}" viewBox="0 0 32 32"><rect width="20" height="22" x="6" y="5" fill="none" stroke="currentColor" stroke-width="2.5" rx="2"/><circle cx="13" cy="12" r="2" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="m9 23 5-6 4 4 2-3 3 5"/></svg>`,
    audio: `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" role="img" aria-label="音频文件"><g data-layer="base" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2.3" d="M8 4.5h10.8L24 9.7v17.8H8z"/><path stroke-width="2.3" d="M18.5 4.8v5.4h5.2"/></g><g data-layer="detail"><path fill="currentColor" d="M20.5 13.6v8.2a3.25 3.25 0 1 1-2.2-3.08v-4.07l-6 1.7v6.25a3.25 3.25 0 1 1-2.2-3.08v-5.7a1.1 1.1 0 0 1 .8-1.06l8.2-2.3a1.1 1.1 0 0 1 1.4 1.14Z"/><path fill="#fff" fill-opacity=".62" d="M12.35 15.08 18.3 13.4v1.78l-5.95 1.68z"/></g></svg>`,
    video: `<svg class="${className}" viewBox="0 0 32 32"><rect width="17" height="13" x="5" y="10" fill="none" stroke="currentColor" stroke-width="2.5" rx="2"/><path fill="currentColor" d="m22 14 6-3v11l-6-3z"/></svg>`,
    archive: `<svg class="${className}" viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.5" d="M9 4h10l5 5v19H9z"/><path fill="currentColor" d="M18 4v7h7M13 13h3v3h-3zm3 3h3v3h-3zm-3 3h3v3h-3z"/></svg>`,
    cache: `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" role="img" aria-label="缓存文件"><g data-layer="base" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2.3" d="M8 4.5h10.8L24 9.7v17.8H8z"/><path stroke-width="2.3" d="M18.5 4.8v5.4h5.2"/></g><g data-layer="detail" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="15.4" cy="15" stroke-width="1.9" rx="5.5" ry="2.55"/><path stroke-width="1.9" d="M9.9 15v5.2c0 1.42 2.46 2.55 5.5 2.55s5.5-1.13 5.5-2.55V15"/><path stroke-width="1.7" d="M10 17.65c0 1.4 2.43 2.52 5.4 2.52 2.95 0 5.34-1.1 5.5-2.45"/></g><g data-layer="highlight" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="1.7" d="M24.2 17.1h2.5v-2.5"/><path stroke-width="1.7" d="M26.35 16.75a6.05 6.05 0 0 0-2.75-4.55"/></g></svg>`,
    exe: `<svg class="${className}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" role="img" aria-label="exe文件"><g data-layer="base"><path fill="currentColor" d="M8 3.5h11.2L26 10.3V26a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6.5a3 3 0 0 1 3-3Z"/><path fill="#fed7aa" d="M19 3.8v5.45a1.35 1.35 0 0 0 1.35 1.35h5.25Z"/></g><g data-layer="detail"><rect width="17.4" height="12.4" x="7.3" y="12.2" fill="#fff7ed" rx="2.2"/><g fill="none" stroke="#c2410c" stroke-linecap="round" stroke-linejoin="round"><circle cx="14.05" cy="18.65" r="3" stroke-width="1.55"/><path stroke-width="1.45" d="M14.05 13.75v-1.15M14.05 24.7v-1.15M9.15 18.65H8M20.1 18.65h-1.15M10.58 15.18l-.82-.82M18.34 22.94l-.82-.82M17.52 15.18l.82-.82M9.76 22.94l.82-.82"/><circle cx="21" cy="15.1" r="2.05" stroke-width="1.45"/><path stroke-width="1.35" d="M21 11.75v-.8M21 19.25v-.8M17.65 15.1h-.8M25.15 15.1h-.8M18.6 12.7l-.57-.57M23.97 18.07l-.57-.57M23.4 12.7l.57-.57M18.03 18.07l.57-.57"/></g></g><g data-layer="highlight"><path fill="#fff" fill-opacity=".68" d="M8.6 6.3h7.65v1.8H8.6z"/><path fill="#9a3412" fill-opacity=".22" d="M8 29h15a3 3 0 0 0 3-3v-1H5v1a3 3 0 0 0 3 3Z"/></g></svg>`,
  };

  return icons[type] || icons.doc;
}

function findItemInCurrentFolder(id) {
  return getFolderItems(getCurrentFolder()).find((item) => item.id === id);
}

function openItem(item) {
  if (isFolder(item)) {
    openFolder(item);
    return;
  }

  openFilePreview(item);
}

function isFolder(item) {
  return ["folder", "lockedFolder", "hiddenLockedFolder"].includes(item.kind);
}

function openFolder(folder) {
  if (folder.password) {
    appState.pendingFolder = folder;
    passwordTitle.textContent = folder.name;
    passwordInput.value = "";
    passwordError.textContent = "";
    passwordDialog.showModal();
    requestAnimationFrame(() => passwordInput.focus());
    return;
  }

  enterFolder(folder);
}

function enterFolder(folder) {
  appState.path.push(folder.id);
  resetSearch();
  render();
}

function openFilePreview(file) {
  fileDialogTitle.textContent = file.name;
  fileDialogType.textContent =
    file.kind === "image" ? "图片预览" : file.kind === "tool" ? "应用程序" : "文件预览";

  if (file.kind === "image") {
    fileDialogBody.innerHTML = `<img class="image-preview" src="${file.src}" alt="${file.alt || file.name}" referrerpolicy="no-referrer" />`;
  } else if (file.kind === "tool" && file.toolType === "gibberishRecover") {
    openGibberishRecoveryTool(file);
  } else if (file.kind === "tool" && file.toolType === "legacyPortal") {
    openLegacyPortalTool(file);
  } else if (file.contentHtml) {
    fileDialogBody.innerHTML = `<article class="document-preview document-html">${file.contentHtml}</article>`;
  } else {
    fileDialogBody.innerHTML = `<article class="document-preview">${escapeHtml(file.content || "")}</article>`;
  }

  fileDialog.showModal();
}

function openGibberishRecoveryTool(file) {
  fileDialogBody.innerHTML = `
    <section class="recovery-tool" data-tool-id="${file.id}">
      <div class="recovery-toolbar">
        <span class="recovery-app-icon" aria-hidden="true">${getIconSvg("exe")}</span>
        <div>
          <h2>乱码恢复助手</h2>
          <p>输入待恢复文本，系统会尝试匹配旧版编码记录。</p>
        </div>
      </div>
      <label class="recovery-label" for="recoveryInput">输入栏</label>
      <textarea id="recoveryInput" class="recovery-input" rows="4" spellcheck="false" placeholder="请输入需要恢复的字符串"></textarea>
      <button class="primary-button recovery-button" type="button" data-recover-action>恢复</button>
      <div class="recovery-output-wrap">
        <strong>输出栏</strong>
        <output class="recovery-output" data-recovery-output>等待输入。</output>
      </div>
    </section>
  `;
}

function openLegacyPortalTool(file) {
  fileDialogBody.innerHTML = `
    <section class="legacy-portal" data-tool-id="${file.id}">
      <div class="legacy-window">
        <div class="legacy-window-bar">
          <span class="legacy-status-dot"></span>
          <span>旧版信息系统连接器</span>
        </div>
        <div class="legacy-account-grid">
          <label>用户名：</label>
          <input type="text" value="${escapeHtml(file.username)}" disabled />
          <label>用户ID：</label>
          <input type="text" value="${escapeHtml(file.userId)}" disabled />
        </div>
        <label class="legacy-address-label" for="legacyAddressInput">地址链接：</label>
        <div class="legacy-link-row">
          <input id="legacyAddressInput" class="legacy-address-input" type="text" spellcheck="false" autocomplete="off" />
          <button class="primary-button legacy-link-button" type="button" data-legacy-link-action>
            <span class="legacy-button-text">链接</span>
            <span class="legacy-spinner" aria-hidden="true"></span>
          </button>
        </div>
        <output class="legacy-link-output" data-legacy-link-output></output>
      </div>
    </section>
  `;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

fileGrid.addEventListener("click", (event) => {
  const tile = event.target.closest("[data-item]");
  if (!tile) return;

  const item = findItemInCurrentFolder(tile.dataset.item);
  if (item) openItem(item);
});

fileDialogBody.addEventListener("click", (event) => {
  const action = event.target.closest("[data-recover-action]");
  if (!action) return;

  const toolPanel = event.target.closest("[data-tool-id]");
  const tool = findItemById(fileSystem.root, toolPanel?.dataset.toolId);
  const input = toolPanel?.querySelector("#recoveryInput");
  const output = toolPanel?.querySelector("[data-recovery-output]");
  if (!tool || !input || !output) return;

  const value = input.value.trim();
  const recovered = tool.mappings?.[value];

  if (recovered) {
    output.classList.remove("recovery-error");
    output.textContent = recovered;
    return;
  }

  output.classList.add("recovery-error");
  output.textContent = "无法恢复无法恢复无法恢复无法恢复无法恢复无法恢复";
});

fileDialogBody.addEventListener("click", (event) => {
  const action = event.target.closest("[data-legacy-link-action]");
  if (!action || action.disabled) return;

  const toolPanel = event.target.closest("[data-tool-id]");
  const tool = findItemById(fileSystem.root, toolPanel?.dataset.toolId);
  const input = toolPanel?.querySelector("#legacyAddressInput");
  const output = toolPanel?.querySelector("[data-legacy-link-output]");
  if (!tool || !input || !output) return;

  action.disabled = true;
  action.classList.add("is-loading");
  toolPanel.classList.remove("has-error");
  output.classList.remove("legacy-error", "legacy-success");
  output.textContent = "";

  window.setTimeout(() => {
    action.disabled = false;
    action.classList.remove("is-loading");

    if (input.value.trim() !== tool.correctAddress) {
      toolPanel.classList.add("has-error");
      output.classList.add("legacy-error");
      output.textContent = "链接失败，请检查地址";
      return;
    }

    toolPanel.classList.remove("has-error");
    output.classList.add("legacy-success");
    output.textContent = "链接成功";
    window.setTimeout(() => {
      window.open(tool.targetUrl, "_blank", "noopener");
    }, 150);
  }, 500);
});

function findItemById(folder, id) {
  for (const item of getFolderItems(folder)) {
    if (item.id === id) return item;
    if (isFolder(item)) {
      const found = findItemById(item, id);
      if (found) return found;
    }
  }

  return null;
}

rootButton.addEventListener("click", () => {
  appState.path = ["root"];
  resetSearch();
  render();
});

pathTrail.addEventListener("click", (event) => {
  const segment = event.target.closest("[data-path-index]");
  if (!segment) return;

  const pathIndex = Number(segment.dataset.pathIndex);
  appState.path = appState.path.slice(0, pathIndex + 1);
  resetSearch();
  render();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  appState.searchQuery = searchInput.value;
  render();
});

searchInput.addEventListener("input", () => {
  appState.searchQuery = searchInput.value;
  render();
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const folder = appState.pendingFolder;
  if (!folder) return;

  if (passwordInput.value === folder.password) {
    passwordDialog.close();
    appState.pendingFolder = null;
    enterFolder(folder);
    return;
  }

  passwordError.textContent = "密码错误";
});

showHiddenToggle.addEventListener("change", () => {
  appState.showHidden = showHiddenToggle.checked;
  render();
});

layoutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    appState.layout = button.dataset.layout;
    layoutButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });
    render();
  });
});

document.querySelector("#settingsButton").addEventListener("click", () => {
  showHiddenToggle.checked = appState.showHidden;
  settingsDialog.showModal();
});

document.querySelector("#closeSettingsDialog").addEventListener("click", () => {
  settingsDialog.close();
});

document.querySelector("#closeFileDialog").addEventListener("click", () => {
  fileDialog.close();
});

document.querySelector("#closePasswordDialog").addEventListener("click", () => {
  passwordDialog.close();
  appState.pendingFolder = null;
});

render();
