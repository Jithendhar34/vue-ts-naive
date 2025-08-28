<template>
  <n-card title="QR Code Example">
  <div id="qr-code">
    <n-qr-code value="https://example.com" size="150" />
  </div>
  <n-button @click="handleDownloadQRCode" type="primary" class="mt-2">
    Download QR Code
  </n-button>
</n-card>


   
  <!-- ✅ Loading Spinner (shows only when loading is true) -->
  <div v-if="loading" class="loading-container">
    <n-spin size="large" description="Loading..." />
  </div>

  <!-- ✅ Switches -->
  <n-space>
    <n-switch :rubber-band="false" loading />
    <n-switch
      :rubber-band="false"
      :value="active"
      :loading="loading"
      @update:value="handleUpdateValue"
    />
  </n-space>

  <!-- ✅ Page Header -->
  <n-page-header subtitle="A podcast to improve designs" @back="handleBack">
    <n-grid :cols="5">
      <n-gi><n-statistic label="Episodes" value="125" /></n-gi>
      <n-gi><n-statistic label="Guests" value="22" /></n-gi>
      <n-gi><n-statistic label="Apologies" value="36" /></n-gi>
      <n-gi><n-statistic label="Topics" value="83" /></n-gi>
      <n-gi><n-statistic label="Reference Links" value="2,346" /></n-gi>
    </n-grid>

    <template #title>
      <a href="https://anyway.fm/" style="text-decoration: none; color: inherit">
        Anyway.FM
      </a>
    </template>

    <template #header>
      <n-breadcrumb>
        <n-breadcrumb-item>Podcast</n-breadcrumb-item>
        <n-breadcrumb-item>Best Collection</n-breadcrumb-item>
        <n-breadcrumb-item>Ultimate Best Collection</n-breadcrumb-item>
        <n-breadcrumb-item>Anyway.FM</n-breadcrumb-item>
      </n-breadcrumb>
    </template>

    <template #avatar>
      <n-avatar
        src="https://cdnimg103.lizhi.fm/user/2017/02/04/2583325032200238082_160x160.jpg"
      />
    </template>

    <template #extra>
      <n-space>
        <n-button>Refresh</n-button>
        <n-dropdown :options="options" placement="bottom-start">
          <n-button :bordered="false" style="padding: 0 4px">···</n-button>
        </n-dropdown>
      </n-space>
    </template>

    <template #footer>
      As of April 3, 2021
    </template>
  </n-page-header>

  <!-- ✅ Main Content -->
  <n-space vertical size="large" style="width: 100%; padding: 20px;">
    <!-- Checkbox + Switch Group -->
    <div class="center-inline">
      <n-space align="center" size="large">
        <n-checkbox v-model:checked="checked" :indeterminate="indeterminate">
          <span class="checkbox-label">Checkbox</span>
        </n-checkbox>

        <n-checkbox v-model:checked="checked" :indeterminate="indeterminate" />
        <n-checkbox v-model:checked="checked" :indeterminate="indeterminate" disabled />

        <n-switch v-model:value="checked">
          <template #checked>Checked</template>
          <template #unchecked>Unchecked</template>
        </n-switch>

        <n-switch v-model:value="indeterminate">
          <template #checked>Indeterminate</template>
          <template #unchecked>Not Indeterminate</template>
        </n-switch>
      </n-space>
    </div>

    <n-divider />

    <!-- Buttons -->
    <n-space justify="center" size="large">
      <n-button type="primary">Primary</n-button>
      <n-button type="info">Info</n-button>
      <n-button type="success">Success</n-button>
      <n-button type="warning">Warning</n-button>
      <n-button type="error">Error</n-button>
    </n-space>
    
    <n-divider />

    <!-- Carousel -->
    <n-carousel autoplay show-arrow style="height: 300px; border-radius: 12px; overflow: hidden;">
      <img class="carousel-img" src="https://picsum.photos/id/1015/600/300" alt="img1" />
      <img class="carousel-img" src="https://picsum.photos/id/1016/600/300" alt="img2" />
      <img class="carousel-img" src="https://picsum.photos/id/1018/600/300" alt="img3" />
    </n-carousel>

    <n-divider />

    <!-- ✅ Watermarked Table -->
    <n-watermark
      content="LedgerOne"
      cross
      selectable
      :font-size="30"
      :line-height="30"
      :width="250"
      :height="200"
      :x-offset="20"
      :y-offset="40"
      :rotate="-20"
      :z-index="0"
    >
      <div class="table-container">
        <n-table :bordered="false" :single-line="false">
          <thead>
            <tr>
              <th>Column 1</th>
              <th>Column 2</th>
              <th>Column 3</th>
              <th>Column 4</th>
              <th>Column 5</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Data 1</td>
              <td>Data 2</td>
              <td>Data 3</td>
              <td>Data 4</td>
              <td>Data 5</td>
            </tr>
            <tr>
              <td>Data 6</td>
              <td>Data 7</td>
              <td>Data 8</td>
              <td>Data 9</td>
              <td>Data 10</td>
            </tr>
          </tbody>
        </n-table>
      </div>
    </n-watermark>

    <n-divider />

    <!-- Cards -->
    <n-space justify="center" size="large" wrap>
      <div><b>CARDS</b></div>
      <n-card title="Card 1" style="width: 300px;">
        <p>This is the first card with Naive UI.</p>
        <n-button type="primary" size="small">Action</n-button>
      </n-card>

      <n-card title="Card 2" style="width: 300px;">
        <p>This is the second card with Naive UI.</p>
        <n-button type="success" size="small">Confirm</n-button>
      </n-card>

      <n-card title="Card 3" style="width: 300px;">
        <p>This is the third card with Naive UI.</p>
        <n-button type="warning" size="small">Warn</n-button>
      </n-card>
    </n-space>

    <n-divider />

    <!-- Inputs -->
    <n-space vertical style="max-width: 400px; margin: 0 auto;">
      <n-input v-model:value="inputValue" placeholder="Type something..." />
      <n-input type="password" placeholder="Enter password" />
    </n-space>

    <n-divider />

    <!-- Collapse -->
    <n-collapse>
      <template #header-extra>
        <n-icon><CashIcon /></n-icon>
      </template>
      <template #arrow>
        <n-icon><CashIcon /></n-icon>
      </template>

      <n-collapse-item title="Bronze" name="1">
        <div>good</div>
      </n-collapse-item>

      <n-collapse-item title="Silver" name="2">
        <div>nice</div>
      </n-collapse-item>

      <n-collapse-item title="Gold" name="3">
        <div>very good</div>
      </n-collapse-item>
    </n-collapse>

    <n-divider />

    <!-- Icons -->
    <n-space justify="center" size="large">
      <div><b>ICONS</b></div>
      <n-icon size="40"><GameControllerOutline /></n-icon>
      <n-icon size="40" color="#0e7a0d"><GameController /></n-icon>
      <n-icon size="40" :component="GameController" />
    </n-space>
  </n-space>

  <n-timeline>
    <n-timeline-item content="Oops" />
    <n-timeline-item
      type="success"
      title="Success"
      content="success content"
      time="2018-04-03 20:46"
    />
    <n-timeline-item
      type="error"
      content="Error content"
      time="2018-04-03 20:46"
    />
    <n-timeline-item
      type="warning"
      title="Warning"
      content="warning content"
      time="2018-04-03 20:46"
    />
    <n-timeline-item
      type="info"
      title="Info"
      content="info content"
      time="2018-04-03 20:46"
      line-type="dashed"
    />
    <n-timeline-item content="Oops" />
  </n-timeline>
  
</template>
<script lang="ts">
import { defineComponent, ref } from "vue"
import { useMessage } from "naive-ui"
import { CashOutline as CashIcon, GameController, GameControllerOutline } from "@vicons/ionicons5"
import {
  NSpace,
  NCheckbox,
  NSwitch,
  NDivider,
  NButton,
  NCarousel,
  NCard,
  NInput,
  NCollapse,
  NCollapseItem,
  NIcon,
  NPageHeader,
  NGrid,
  NGi,
  NStatistic,
  NBreadcrumb,
  NBreadcrumbItem,
  NAvatar,
  NDropdown,
  NTable,
  NWatermark,
  NSpin,
  NQrCode
} from "naive-ui"

export default defineComponent({
  name: "NaiveUiDemo",
  components: {
    CashIcon,
    GameController,
    GameControllerOutline,
    NSpace,
    NCheckbox,
    NSwitch,
    NDivider,
    NButton,
    NCarousel,
    NCard,
    NInput,
    NCollapse,
    NCollapseItem,
    NIcon,
    NPageHeader,
    NGrid,
    NGi,
    NStatistic,
    NBreadcrumb,
    NBreadcrumbItem,
    NAvatar,
    NDropdown,
    NTable,
    NWatermark,
    NSpin,
    NQrCode
  },
  setup() {
    const activeRef = ref(false)
    const loadingRef = ref(false)
    const checked = ref(false)
    const indeterminate = ref(false)
    const inputValue = ref("")
    const message = useMessage()

    const options = [
      { label: "More episodes", key: "1" },
      { label: "More guests", key: "2" },
      { label: "More topics", key: "3" }
    ]

    function handleBack() {
      message.info("[onBack]")
    }

    function handleUpdateValue(value: boolean) {
      loadingRef.value = true
      setTimeout(() => {
        activeRef.value = value
        loadingRef.value = false
      }, 1000)
    }

    // QR Code Download
    function handleDownloadQRCode() {
      const canvas = document
        .querySelector('#qr-code')
        ?.querySelector<HTMLCanvasElement>('canvas')
      if (canvas) {
        const url = canvas.toDataURL()
        const a = document.createElement('a')
        a.download = 'QRCode.png'
        a.href = url
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      }
    }

    return {
      active: activeRef,
      loading: loadingRef,
      handleUpdateValue,
      checked,
      indeterminate,
      inputValue,
      GameController,
      options,
      handleBack,
      handleDownloadQRCode
    }
  }
})
</script>


<style scoped>
.center-inline {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.checkbox-label {
  font-weight: 600;
  color: #4f46e5;
  margin-left: 6px;
}

.carousel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.table-container {
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh; /* Full viewport height */
  width: 100vw;  /* Full viewport width */
}
</style>
