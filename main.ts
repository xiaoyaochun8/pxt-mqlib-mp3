/**
 * mqMp3 blocks
 * 文字转语音
 * http://ai-speaker.net/
 * https://www.ttsonline.cn/
 */
//% groups=['mp3']
namespace mqlib {
    
    export enum LoopMode {
        //% block="单曲停止"
        M1 = 1,
        //% block="单曲循环"
        M2 = 2,
        //% block="全部循环"
        M3 = 3
    }
    export enum MyMusicList {
        //% block="强军战歌"
        m1 = 1,
        //% block="勇气大爆发"
        m2 = 2,
        //% block="蜗牛与黄鹂鸟"
        m3 = 3,
        //% block="数鸭子"
        m4 = 4,
        //% block="葫芦娃"
        m5 = 5,
        //% block="加油鸭"
        m6 = 6,
        //% block="小跳蛙"
        m7 = 7,
        //% block="白龙马"
        m8 = 8,
        //% block="少年英雄小哪吒"
        m9 = 9,
        //% block="猴哥"
        m10 = 10,
        //% block="听我说谢谢你"
        m11 = 11,
        //% block="小朋友，快来和我玩啊"
        m12 = 12,
        //% block="你好，我是智障机器人零号"
        m13 = 13,
        //% block="小朋友，起床啦"
        m14 = 14,
        //% block="我不会"
        m15 = 15,
        //% block="我不知道"
        m16 = 16,
        //% block="倒车，请注意"
        m17 = 17,
        //% block="不好意思，说错了"
        m18 = 18,
        //% block="你来说说看"
        m19 = 19,
        //% block="我想听听你的想法"
        m20 = 20,
        //% block="雷达节奏1"
        m21 = 21,
        //% block="雷达节奏2"
        m22 = 22,
        //% block="吃俺老孙一棒"
        m23 = 23,
        //% block="充电中"
        m24 = 24,
        //% block="充电完成"
        m25 = 25,
        //% block="充电出现错误"
        m26 = 26,
        //% block="Go Go Go"
        m27 = 27,
        //% block="Move Move Move"
        m28 = 28,
        //% block="47-25-72"
        m29 = 29,
        //% block="谢谢"
        m30 = 30,
        //% block="你个臭机器人"
        m31 = 31,
        //% block="我很愤怒"
        m32 = 32,
        //% block="我会变魔术"
        m33 = 33,
        //% block="我需要支援"
        m34 = 34,
        //% block="打开防护罩"
        m35 = 35,
        //% block="关闭防护罩-港"
        m36 = 36,
        //% block="发射激光-港"
        m37 = 37,
        //% block="发射火箭弹-港"
        m38 = 38,
        //% block="发射导弹-港"
        m39 = 39,
        //% block="发射核武器-港"
        m40 = 40,
        //% block="核武器还在生产中-港"
        m41 = 41,
        //% block="歌曲-爱我中华"
        m42 = 42,
        //% block="歌曲-荷塘月色"
        m43 = 43,
        //% block="歌曲-月亮之上"
        m44 = 44,
        //% block="歌曲-自由飞翔"
        m45 = 45,
        //% block="歌曲-苹果香"
        m46 = 46,
        //% block="歌曲-响扇舞-爱我中华"
        m47 = 47,
        //% block="倒计时-十秒"
        m48 = 48,
        //% block="倒计时-人声"
        m49 = 49,
        //% block="倒计时-人声2"
        m50 = 50,
        //% block="倒计时-半机器人"
        m51 = 51,
        //% block="倒计时-机器人"
        m52 = 52,
        //% block="倒计时-炸弹"
        m53 = 53,
        //% block="倒计时-炸弹2"
        m54 = 54,
        //% block="警报"
        m55 = 55,
        //% block="警报2"
        m56 = 56,
        //% block="警报-基地被攻击"
        m57 = 57,
        //% block="碰撞-刀和盾"
        m58 = 58,
        //% block="碰撞-刀剑"
        m59 = 59,
        //% block="大炮发射"
        m60 = 60,
        //% block="导弹发射"
        m61 = 61,
        //% block="枪-M60"
        m62 = 62,
        //% block="枪-步枪"
        m63 = 63,
        //% block="枪-单声"
        m64 = 64,
        //% block="枪-单声2"
        m65 = 65,
        //% block="枪-单声3"
        m66 = 66,
        //% block="枪-机枪扫射"
        m67 = 67,
        //% block="枪-砰砰砰"
        m68 = 68,
        //% block="枪-重武器"
        m69 = 69,
        //% block="汽车锁车声"
        m70 = 70,
        //% block="汽车发动机怠速轰鸣声"
        m71 = 71,
        //% block="汽车滴滴"
        m72 = 72,
        //% block="汽车启动"
        m73 = 73,
        //% block="微波炉加热食物"
        m74 = 74
    }
    
    //% subcategory="mp3"
    //% group='mp3'
    //% block="Mp3初始化模块"
    //% weight=100
    export function Mp3Init() {
        serial.redirect(SerialPin.P0, SerialPin.P1, BaudRate.BaudRate9600)
        Mp3SetLoopMode(1)
    }
    //% subcategory="mp3"
    //% group='mp3'
    //% block="Mp3播放音乐 编号 $n"
    //% weight=99
    //% n.min=1 n.max=65535 n.defl=1
    export function Mp3PlaySound(n: number) {
        let buf = pins.createBuffer(9)
        buf[0] = 0xfe
        buf[1] = 0x09
        buf[2] = 0xff
        buf[3] = 0xff
        buf[4] = 0x07
        buf[5] = 0x00
        buf[6] = n
        buf[7] = n + 12
        buf[8] = 0xbe
        serial.writeBuffer(buf)
    }
    //% subcategory="mp3"
    //% group='mp3'
    //% block="Mp3播放音乐 名称 $m"
    //% weight=99
    export function Mp3PlaySoundByName(m: MyMusicList) {
        Mp3PlaySound(m)
    }
    //% subcategory="mp3"
    //% group='mp3'
    //% block="Mp3停止播放音乐"
    //% weight=97
    export function Mp3StopPlaySound() {
        let buf = pins.createBuffer(7)
        buf[0] = 0xfe
        buf[1] = 0x07
        buf[2] = 0xff
        buf[3] = 0xff
        buf[4] = 0x04
        buf[5] = 0x07
        buf[6] = 0xbe
        serial.writeBuffer(buf)
    }
    //% subcategory="mp3"
    //% group='mp3'
    //% block="Mp3暂停播放音乐"
    //% weight=98
    export function Mp3PausePlaySound() {
        let buf = pins.createBuffer(7)
        buf[0] = 0xfe
        buf[1] = 0x07
        buf[2] = 0xff
        buf[3] = 0xff
        buf[4] = 0x03
        buf[5] = 0x06
        buf[6] = 0xbe
        serial.writeBuffer(buf)
    }
    //% subcategory="mp3"
    //% group='mp3'
    //% block="Mp3设置循环模式 $mode"
    //% weight=96
    export function Mp3SetLoopMode(mode:LoopMode) {
        let buf = pins.createBuffer(10)
        buf[0] = 0xfe
        buf[1] = 0x0a
        buf[2] = 0xff
        buf[3] = 0xff
        buf[4] = 0x18
        buf[5] = 0x06
        buf[6] = 0x00
        buf[7] = 0x00
        buf[8] = 0x24
        buf[9] = 0xbe
        //单曲不循环
        if(mode == 1){

        //单曲循环
        } else if (mode == 2) {
            buf[5] = 0x02
            buf[8] = 0x20
        //全部循环
        } else if (mode == 2) {
            buf[5] = 0x01
            buf[8] = 0x1f
        }
        serial.writeBuffer(buf)
    }
    //% subcategory="mp3"
    //% group='mp3'
    //% block="Mp3播放上一曲"
    //% weight=95
    export function Mp3PlayPrev() {
        let buf = pins.createBuffer(7)
        buf[0] = 0xfe
        buf[1] = 0x07
        buf[2] = 0xff
        buf[3] = 0xff
        buf[4] = 0x05
        buf[5] = 0x08
        buf[6] = 0xbe
        serial.writeBuffer(buf)
    }
    //% subcategory="mp3"
    //% group='mp3'
    //% block="Mp3播放下一曲"
    //% weight=94
    export function Mp3PlayNext() {
        let buf = pins.createBuffer(7)
        buf[0] = 0xfe
        buf[1] = 0x07
        buf[2] = 0xff
        buf[3] = 0xff
        buf[4] = 0x06
        buf[5] = 0x09
        buf[6] = 0xbe
        serial.writeBuffer(buf)
    }
    
}