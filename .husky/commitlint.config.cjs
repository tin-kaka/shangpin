// commitlint.config.cjs
module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat", // 新功能
        "fix", // 修复bug
        "docs", // 文档修改
        "style", // 代码格式修改（不是css）
        "refactor", // 重构
        "perf", // 性能优化
        "test", // 测试
        "chore", // 构建/依赖修改
        "revert", // 回滚
        "build", // 构建发布
      ],
    ],
    "type-case": [0],
    "type-empty": [0],
    "scope-empty": [0],
    "scope-case": [0],
    "subject-full-stop": [0, "never"],
    "subject-case": [0, "never"],
    "header-max-length": [0, "always", 72],
  },
};
