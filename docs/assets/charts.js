// assets/charts.js
(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  var palette = [accent, accent2, '#7c3aed', '#059669', '#d97706', muted];
  var palette2 = [accent2, accent + 'cc', accent2 + '99', accent + '66'];

  // --- Chart 1: GDP Trend ---
  (function() {
    var el = document.getElementById('chart-gdp');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });

    var years = ['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'];
    var gdp = [761193, 847383, 936010, 1005872, 1034868, 1173823, 1234029, 1294272, 1348066, 1401879];
    var growth = [6.9, 6.9, 6.7, 6.0, 2.2, 8.4, 3.0, 5.2, 5.0, 4.0];

    chart.setOption({
      tooltip: {
        trigger: 'axis',
        appendToBody: true,
        axisPointer: { type: 'cross' }
      },
      legend: {
        data: ['GDP (亿元)', '同比增长率 (%)'],
        bottom: 0,
        textStyle: { color: muted }
      },
      grid: { left: 60, right: 60, top: 20, bottom: 50 },
      xAxis: {
        type: 'category',
        data: years,
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted }
      },
      yAxis: [
        {
          type: 'value',
          name: '亿元',
          nameTextStyle: { color: muted },
          axisLine: { show: false },
          splitLine: { lineStyle: { color: rule, type: 'dashed' } },
          axisLabel: {
            color: muted,
            formatter: function(v) { return (v / 10000).toFixed(0) + '万'; }
          }
        },
        {
          type: 'value',
          name: '%',
          min: 0,
          max: 10,
          nameTextStyle: { color: muted },
          axisLine: { show: false },
          splitLine: { show: false },
          axisLabel: { color: muted }
        }
      ],
      series: [
        {
          name: 'GDP (亿元)',
          type: 'bar',
          data: gdp,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: accent },
                { offset: 1, color: accent + '66' }
              ]
            },
            borderRadius: [4, 4, 0, 0]
          }
        },
        {
          name: '同比增长率 (%)',
          type: 'line',
          yAxisIndex: 1,
          data: growth,
          smooth: true,
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: { color: accent2, width: 3 },
          itemStyle: { color: accent2 },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: accent2 + '33' },
                { offset: 1, color: accent2 + '05' }
              ]
            }
          }
        }
      ],
      animation: false
    });

    window.addEventListener('resize', function() { chart.resize(); });
  })();

  // --- Chart 2: Population & Urbanization ---
  (function() {
    var el = document.getElementById('chart-population');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });

    var years = ['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'];
    var total = [139232, 140011, 140541, 141008, 141212, 141260, 141175, 140967, 140828, 140489];
    var urban = [81924, 84343, 86433, 88426, 90220, 91425, 92071, 93267, 94350, 95380];
    var rural = [57308, 55668, 54108, 52582, 50992, 49835, 49104, 47700, 46478, 45109];

    chart.setOption({
      tooltip: {
        trigger: 'axis',
        appendToBody: true,
        formatter: function(params) {
          var s = '<b>' + params[0].axisValue + '</b><br/>';
          params.forEach(function(p) {
            s += p.marker + ' ' + p.seriesName + ': ' + p.value.toLocaleString() + ' 万人<br/>';
          });
          return s;
        }
      },
      legend: {
        data: ['城镇人口', '乡村人口', '总人口'],
        bottom: 0,
        textStyle: { color: muted }
      },
      grid: { left: 60, right: 30, top: 20, bottom: 50 },
      xAxis: {
        type: 'category',
        data: years,
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted }
      },
      yAxis: {
        type: 'value',
        name: '万人',
        nameTextStyle: { color: muted },
        axisLine: { show: false },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        axisLabel: {
          color: muted,
          formatter: function(v) { return (v / 10000).toFixed(1) + '亿'; }
        }
      },
      series: [
        {
          name: '城镇人口',
          type: 'bar',
          stack: 'population',
          data: urban,
          itemStyle: { color: accent }
        },
        {
          name: '乡村人口',
          type: 'bar',
          stack: 'population',
          data: rural,
          itemStyle: { color: accent + '44' }
        },
        {
          name: '总人口',
          type: 'line',
          data: total,
          smooth: true,
          symbol: 'diamond',
          symbolSize: 8,
          lineStyle: { color: '#7c3aed', width: 2, type: 'dashed' },
          itemStyle: { color: '#7c3aed' }
        }
      ],
      animation: false
    });

    window.addEventListener('resize', function() { chart.resize(); });
  })();

  // --- Chart 3: Price Indices ---
  (function() {
    var el = document.getElementById('chart-price');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });

    var years = ['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'];
    var cpi = [102.0, 101.6, 102.1, 102.9, 102.5, 100.9, 102.0, 100.2, 100.2, 100.0];
    var ppi = [96.4, 97.8, 97.0, 98.6, 106.3, 103.5, 99.7, 98.2, 108.1, 104.1];
    var rpi = [101.9, 101.3, 102.1, 103.2, 103.0, 100.7, 102.0, 100.1, 100.3, 99.8];

    chart.setOption({
      tooltip: {
        trigger: 'axis',
        appendToBody: true,
        valueFormatter: function(v) { return v.toFixed(1) + '%'; }
      },
      legend: {
        data: ['CPI (居民消费价格)', 'PPI (工业生产者出厂价格)', '农村CPI'],
        bottom: 0,
        textStyle: { color: muted }
      },
      grid: { left: 50, right: 20, top: 20, bottom: 50 },
      xAxis: {
        type: 'category',
        data: years,
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted }
      },
      yAxis: {
        type: 'value',
        min: 94,
        max: 112,
        axisLine: { show: false },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        axisLabel: {
          color: muted,
          formatter: '{value}%'
        }
      },
      series: [
        {
          name: 'CPI (居民消费价格)',
          type: 'line',
          data: cpi,
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { color: accent, width: 2.5 },
          itemStyle: { color: accent },
          areaStyle: {
            color: {
              type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: accent + '22' },
                { offset: 1, color: accent + '02' }
              ]
            }
          }
        },
        {
          name: 'PPI (工业生产者出厂价格)',
          type: 'line',
          data: ppi,
          smooth: true,
          symbol: 'triangle',
          symbolSize: 8,
          lineStyle: { color: accent2, width: 2.5 },
          itemStyle: { color: accent2 }
        },
        {
          name: '农村CPI',
          type: 'line',
          data: rpi,
          smooth: true,
          symbol: 'diamond',
          symbolSize: 6,
          lineStyle: { color: '#7c3aed', width: 2, type: 'dashed' },
          itemStyle: { color: '#7c3aed' }
        }
      ],
      animation: false
    });

    window.addEventListener('resize', function() { chart.resize(); });
  })();

  // --- Chart 4: Industry Value Added ---
  (function() {
    var el = document.getElementById('chart-industry');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });

    var years = ['2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'];
    var primary = [60139, 62099, 64745, 70474, 78031, 83217, 88207, 89169, 91636, 93347];
    var secondary = [295428, 331581, 364835, 379860, 381986, 447138, 467630, 475936, 490305, 499653];
    var tertiary = [405626, 453703, 506430, 555539, 574851, 643468, 678193, 729167, 766125, 808879];

    chart.setOption({
      tooltip: {
        trigger: 'axis',
        appendToBody: true,
        formatter: function(params) {
          var s = '<b>' + params[0].axisValue + '</b><br/>';
          params.forEach(function(p) {
            s += p.marker + ' ' + p.seriesName + ': ' + p.value.toLocaleString() + ' 亿元<br/>';
          });
          return s;
        }
      },
      legend: {
        data: ['第一产业', '第二产业', '第三产业'],
        bottom: 0,
        textStyle: { color: muted }
      },
      grid: { left: 60, right: 30, top: 20, bottom: 50 },
      xAxis: {
        type: 'category',
        data: years,
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted }
      },
      yAxis: {
        type: 'value',
        name: '亿元',
        nameTextStyle: { color: muted },
        axisLine: { show: false },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        axisLabel: {
          color: muted,
          formatter: function(v) { return (v / 10000).toFixed(1) + '万'; }
        }
      },
      series: [
        {
          name: '第一产业',
          type: 'bar',
          stack: 'industry',
          data: primary,
          itemStyle: { color: '#059669' }
        },
        {
          name: '第二产业',
          type: 'bar',
          stack: 'industry',
          data: secondary,
          itemStyle: { color: accent }
        },
        {
          name: '第三产业',
          type: 'bar',
          stack: 'industry',
          data: tertiary,
          itemStyle: { color: accent2 }
        }
      ],
      animation: false
    });

    window.addEventListener('resize', function() { chart.resize(); });
  })();

})();