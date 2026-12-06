# 权限系统设计

> 谁能看什么、改什么，**是最容易出错的地方。**

::: tip 前置知识
先看 [鉴权与 JWT](140-jwt.html)、[SQL 进阶查询](143-sql-advanced.html)。
:::

## 一、最基础：角色

```
用户 → 角色 → 权限
```

| 表 | 存什么 |
|---|---|
| user | 用户 |
| role | 角色（管理员、编辑、访客） |
| user_role | 用户和角色的关系 |
| permission | 权限点（user:read、user:delete） |
| role_permission | 角色和权限的关系 |

**这就是 RBAC（基于角色的访问控制）。**

## 二、权限粒度

| 粒度 | 例子 |
|---|---|
| 菜单级 | 能不能看到"用户管理" |
| 按钮级 | 能不能点"删除" |
| 接口级 | 能不能调 `DELETE /users/1` |
| 数据级 | 只能看自己部门的 |

::: warn 前端隐藏 ≠ 安全
前端把按钮藏了，**用户还是能直接调接口**。

**每个接口都要在后端校验。**
:::

## 三、接口鉴权

```js
// 中间件：检查有没有这个权限
function requirePerm(perm) {
  return (req, res, next) => {
    if (req.user.permissions.includes(perm)) return next()
    res.status(403).json({ code: 403, message: '无权限' })
  }
}

router.delete('/users/:id', auth, requirePerm('user:delete'), deleteUser)
```

## 四、数据级权限（最容易漏）

**"只能看自己的"** —— 这是最常被忽略的。

```js
// ❌ 只校验了登录
app.get('/orders/:id', auth, async (req, res) => {
  const order = await db.getOrder(req.params.id)
  res.json(order)          // 别人的订单也能看
})

// ✅ 校验归属
app.get('/orders/:id', auth, async (req, res) => {
  const order = await db.getOrder(req.params.id)
  if (order.userId !== req.user.uid) {
    return res.status(403).json({ code: 403 })
  }
  res.json(order)
})
```

::: danger 越权是高频高危漏洞
改个 ID 就能看别人数据——**很多系统都有这个问题。**

**每个按 ID 查的接口都要校验归属。**
:::

## 五、前端怎么配合

```js
// 路由守卫
router.beforeEach((to) => {
  if (to.meta.perm && !hasPerm(to.meta.perm)) return '/403'
})

// 按钮级
<el-button v-if="hasPerm('user:delete')">删除</el-button>
```

**只是体验优化，不是安全。**

## 六、常见角色设计

| 角色 | 权限 |
|---|---|
| 超级管理员 | 全部 |
| 管理员 | 除系统设置外 |
| 编辑 | 内容增删改 |
| 访客 | 只读 |

**角色别设计太多，容易乱。**

## 七、更复杂：部门/组织

```
用户 → 部门 → 数据范围
```

可以按：

- 本部门
- 本部门及下级
- 全部
- 仅本人

## 八、审计日志

**谁、什么时候、做了什么。**

```sql
CREATE TABLE audit_log (
  id INT PRIMARY KEY AUTO_INCREMENT,
  uid INT,
  action VARCHAR(50),
  target VARCHAR(100),
  ip VARCHAR(45),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

**敏感操作必须留痕。**

## 九、一份检查清单

```
□ 所有接口都鉴权
□ 按 ID 查询的接口校验归属
□ 前端隐藏只作体验
□ 敏感操作留审计日志
□ 默认拒绝，按需授权
□ 角色最小化
```

## 下一步

API 怎么演进：[API 版本与兼容](192-api-version.html)。

