"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("=======03 基础类型 ==========");
// 1 基础类型: string | number | boolean
const studentName = "小王";
const age = 18;
const isStudent = true;
console.log("1) 基础类型: ", studentName, age, isStudent);
// 2 数组: 两种写法
const scores = [80, 90, 100];
const tags = ["前端", "Java", "Python"];
console.log("2) 数组: ", scores, tags);
// 3 元组: 固定长度 + 固定位置类型
const userInfo = ["小李", 60];
console.log("3) 元组: ", userInfo);
// 4 枚举: 用可读名称代替魔法数字
var Level;
(function (Level) {
    Level[Level["Low"] = 0] = "Low";
    Level[Level["Mid"] = 1] = "Mid";
    Level[Level["High"] = 2] = "High";
})(Level || (Level = {}));
const currentLevel = Level.Mid;
console.log("4) 枚举: ", currentLevel, Level[currentLevel]);
