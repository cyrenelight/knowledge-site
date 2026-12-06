# 表单与校验

::: tip 这一篇是速查
想系统学，走课程：**[Vue 第 6 课：事件与列表](vue06-event.html)**。

本篇适合「已经会写、忘了某个细节」时来翻。
:::

> 表单是"用户输入"的入口，**也是最容易出 bug 的地方。**

::: tip 前置知识
先看 [UI 组件库](73-ui-lib.html)、[事件与列表](14-vue-event.html)。
:::

## 一、双向绑定

```vue
<input v-model="form.name">
<textarea v-model="form.desc"></textarea>
<select v-model="form.city">
  <option value="bj">北京</option>
</select>
<input type="checkbox" v-model="form.agree">
<input type="radio" v-model="form.gender" value="male">
```

`v-model` = `:value` + `@input` 的语法糖。

## 二、修饰符

```vue
<input v-model.trim="form.name">     去首尾空格
<input v-model.number="form.age">    转数字
<input v-model.lazy="form.name">     失焦才更新
```

::: tip .number 很重要
不加的话，`age` 是字符串 `"18"`，`age > 10` 可能出意外结果。
:::

## 三、手写校验

```js
const errors = reactive({})

function validate() {
  errors.name = !form.name ? '请输入姓名' : ''
  errors.age = form.age < 18 ? '需年满 18 岁' : ''
  errors.email = !/^\S+@\S+\.\S+$/.test(form.email) ? '邮箱格式不对' : ''
  return !Object.values(errors).some(Boolean)
}

async function submit() {
  if (!validate()) return
  await api.create(form)
}
```

## 四、用组件库校验（推荐）

Element Plus：

```vue
<el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
  <el-form-item label="用户名" prop="name">
    <el-input v-model="form.name" />
  </el-form-item>

  <el-form-item label="年龄" prop="age">
    <el-input v-model.number="form.age" />
  </el-form-item>

  <el-form-item>
    <el-button type="primary" @click="submit">提交</el-button>
  </el-form-item>
</el-form>
```

```js
const rules = {
  name: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 12, message: '3~12 个字符', trigger: 'blur' }
  ],
  age: [
    { type: 'number', min: 18, message: '需年满 18 岁', trigger: 'blur' }
  ]
}

const formRef = ref()

async function submit() {
  await formRef.value.validate()   // 不通过会抛错
  await api.create(form)
}
```

## 五、自定义校验

```js
const rules = {
  confirm: [
    {
      validator: (rule, value, callback) => {
        if (value !== form.password) callback(new Error('两次密码不一致'))
        else callback()
      },
      trigger: 'blur'
    }
  ]
}
```

## 六、常见表单场景

### ① 提交按钮防重复点击

```js
const submitting = ref(false)

async function submit() {
  if (submitting.value) return
  submitting.value = true
  try { await api.create(form) }
  finally { submitting.value = false }
}
```

### ② 离开前提醒

```js
onBeforeRouteLeave(() => {
  if (isDirty.value) return confirm('有未保存的内容，确定离开？')
})
```

### ③ 动态表单（增删行）

```vue
<div v-for="(item, i) in form.items" :key="i">
  <el-input v-model="item.name" />
  <el-button @click="form.items.splice(i, 1)">删除</el-button>
</div>
<el-button @click="form.items.push({ name: '' })">添加</el-button>
```

::: warn key 别用 index
删除中间项后，后面的 key 全变，会导致输入框内容错位。

**用唯一 id 做 key。**
:::

### ④ 文件上传

```vue
<el-upload
  action="/api/upload"
  :headers="{ Authorization: token }"
  :on-success="handleSuccess"
>
  <el-button>上传</el-button>
</el-upload>
```

## 七、表单的状态管理

```js
const form = reactive({
  name: '',
  age: null,
  tags: []
})

// 重置
Object.assign(form, initialState)

// 是否有改动
const isDirty = computed(() =>
  JSON.stringify(form) !== JSON.stringify(initialState)
)
```

## 八、常见坑

| 坑 | 原因 |
|---|---|
| 校验不生效 | `prop` 名字和 `rules` 的 key 不一致 |
| 数字校验失败 | 没加 `.number`，值是字符串 |
| 重置后校验还在 | 要调 `formRef.value.resetFields()` |
| 提交两次 | 没做防重复 |
| 中文输入法触发校验 | `trigger` 改成 `change` |

## 下一步

把学到的拼成一个项目：项目实战。

