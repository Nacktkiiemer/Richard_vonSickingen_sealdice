// ==UserScript==
// @name 牢夏抽烟
// @author 秋凯_Nacktkiiemer
// @version 1.0.0
// @description 找牢夏要一支烟，使用 .抽烟 <品牌> 
// @license GPL-3.0-only
// ==/UserScript==

if (!seal.ext.find('抽烟')) {
  const ext = seal.ext.new('抽烟', '秋凯', '1.0.0'); 
  const cig = ['万宝路', '七星', '骆驼','好彩','新港','云斯顿','中南海','利群','中华','南京','随机']; 
  const hidden = ['中南海蓝莓爆', '南京九五', '九五之尊'];
  // 创建命令
  const cmdDrawDecks = seal.ext.newCmdItemInfo();
  cmdDrawDecks.name = '抽烟';
  cmdDrawDecks.help = '找牢夏要一支烟，使用 .抽烟 <品牌>\n牢夏的烟盒里有：' + cig.join('、');
  cmdDrawDecks.solve = (ctx, msg, cmdArgs) => {
    if (cmdArgs.getArgN(1) === 'help') {
      const ret = seal.ext.newCmdExecuteResult(true);
      ret.showHelp = true;
      return ret;
    }
    if (!cig.includes(cmdArgs.getArgN(1)) && !hidden.includes(cmdArgs.getArgN(1))) {
      const ret = seal.ext.newCmdExecuteResult(true);
      const replies = [
        '稀奇。这是哪里的新鲜烟草？', 
        '恕我直言，那也称得上是烟？', 
      ]; 
      seal.replyToSender(ctx, msg, replies[Math.floor(Math.random() * replies.length)]);
      return ret;
    }
    const decks = seal.deck.draw(ctx, cmdArgs.getArgN(1), true);
    if (decks['exists']) {
      seal.replyToSender(ctx, msg, seal.format(ctx,'里夏尔特给了{$t玩家}一支') + decks['result']);
      return seal.ext.newCmdExecuteResult(true);
    } else {
      seal.replyToSender(ctx, msg, '抽取牌堆失败，原因：' + decks['err']);
      return seal.ext.newCmdExecuteResult(true);
    }
  };

  // 注册命令
  ext.cmdMap['抽烟'] = cmdDrawDecks;
  ext.cmdMap['smoke'] = cmdDrawDecks;

  // 注册扩展
  seal.ext.register(ext);
}

// Copyright (c) 2026 秋凯_Nacktkiiemer
// SPDX-License-Identifier: GPL-3.0-only
