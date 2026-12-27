/* Rack power and cooling planner. Planning estimates only, not a stamped design. */
(function (root) {
  'use strict';

  var WATER_CP = 4.186; // kJ/kg-K
  var AIR_RHO = 1.2; // kg/m3
  var AIR_CP = 1.005; // kJ/kg-K
  var PF = 0.95;
  var BREAKERS = [20, 30, 40, 50, 60, 70, 80, 90, 100, 125, 150, 175, 200, 225, 250, 300, 350, 400, 450, 500, 600, 800, 1000, 1200, 1600, 2000, 2500, 3000, 4000];

  function num(v, fallback) {
    var n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function nextBreaker(amps) {
    for (var i = 0; i < BREAKERS.length; i++) {
      if (BREAKERS[i] >= amps) return BREAKERS[i];
    }
    return Math.ceil(amps / 100) * 100;
  }

  function calculate(input) {
    var racks = clamp(num(input.racks, 1), 1, 500);
    var kwPerRack = clamp(num(input.kwPerRack, 40), 5, 250);
    var pue = clamp(num(input.pue, 1.3), 1.02, 2.5);
    var cooling = input.cooling === 'air' ? 'air' : 'liquid';
    var liquidShare = cooling === 'liquid' ? clamp(num(input.liquidShare, 0.8), 0.4, 0.98) : 0;
    var deltaT = clamp(num(input.deltaT, 10), 4, 20);
    var cduKw = clamp(num(input.cduKw, 300), 50, 2500);
    var airDeltaC = clamp(num(input.airDeltaC, 12), 6, 20);
    var nPlusOne = input.nPlusOne === true || input.nPlusOne === 'true' || input.nPlusOne === 'on' || input.nPlusOne === 1 || input.nPlusOne === '1';
    var voltage = num(input.voltage, 415) === 480 ? 480 : 415;

    var itKw = racks * kwPerRack;
    var facilityKw = itKw * pue;
    var heatKw = itKw;
    var liquidKw = heatKw * liquidShare;
    var residualAirKw = heatKw - liquidKw;
    var flowLpm = liquidKw > 0 ? (liquidKw / (WATER_CP * deltaT)) * 60 : 0;
    var cduCount = liquidKw > 0 ? Math.ceil(liquidKw / cduKw) : 0;
    var cduInstalled = cduCount ? cduCount + (nPlusOne ? 1 : 0) : 0;
    var airM3h = (residualAirKw / (AIR_RHO * AIR_CP * airDeltaC)) * 3600;
    var density = kwPerRack;
    var airLimit = density > 40 && cooling === 'air';
    var cduHeadroom = cduInstalled ? (cduInstalled * cduKw) - liquidKw : 0;
    var powerModules = Math.max(1, Math.ceil(facilityKw / 500));
    var designFacilityKw = nPlusOne ? facilityKw * (powerModules + 1) / powerModules : facilityKw;
    var coolingDesignKw = nPlusOne ? heatKw * (Math.max(cduCount, 1) + 1) / Math.max(cduCount, 1) : heatKw;
    var feedAmps = (designFacilityKw * 1000) / (Math.sqrt(3) * voltage * PF);
    var breakerAmps = nextBreaker(feedAmps * 1.25);

    return {
      racks: racks,
      kwPerRack: kwPerRack,
      itKw: round(itKw, 1),
      facilityKw: round(facilityKw, 1),
      designFacilityKw: round(designFacilityKw, 1),
      heatKw: round(heatKw, 1),
      coolingDesignKw: round(coolingDesignKw, 1),
      liquidKw: round(liquidKw, 1),
      residualAirKw: round(residualAirKw, 1),
      flowLpm: round(flowLpm, 0),
      flowM3h: round(flowLpm * 0.06, 2),
      cduCount: cduCount,
      cduInstalled: cduInstalled,
      cduHeadroomKw: round(cduHeadroom, 1),
      airM3h: round(airM3h, 0),
      density: round(density, 1),
      pue: pue,
      cooling: cooling,
      airLimit: airLimit,
      nPlusOne: nPlusOne,
      voltage: voltage,
      powerFactor: PF,
      feedAmps: round(feedAmps, 1),
      breakerAmps: breakerAmps,
      notes: notes({
        density: density,
        cooling: cooling,
        airLimit: airLimit,
        liquidShare: liquidShare,
        cduCount: cduCount,
        cduKw: cduKw,
        nPlusOne: nPlusOne
      })
    };
  }

  function notes(s) {
    var out = [];
    if (s.airLimit) out.push('Air cooling above about 40 kW per rack is usually a retrofit problem. Plan rear-door heat exchangers or direct-to-chip liquid.');
    if (s.cooling === 'liquid' && s.density >= 100) out.push('At 100 kW per rack and above, confirm busway, CDU redundancy, and leak detection before you freeze the hall layout.');
    if (s.cooling === 'liquid' && s.liquidShare < 0.7) out.push('If liquid only takes part of the heat, leftover air load still needs CRAH or in-row capacity.');
    if (s.cduCount > 0 && !s.nPlusOne) out.push('CDU count uses nameplate capacity with no spare. Turn on N+1 before you freeze the mechanical design.');
    if (s.nPlusOne) out.push('N+1 adds one spare CDU and raises installed power capacity by one module so a unit can come offline for maintenance.');
    return out;
  }

  function round(n, d) {
    var p = Math.pow(10, d);
    return Math.round(n * p) / p;
  }

  function summaryText(r, cduKw) {
    return [
      'ASG Academy rack power and cooling summary',
      'Racks: ' + r.racks + ' x ' + r.kwPerRack + ' kW',
      'Cooling: ' + r.cooling,
      'PUE: ' + r.pue,
      'N+1: ' + (r.nPlusOne ? 'yes' : 'no'),
      'IT load: ' + r.itKw + ' kW',
      'Facility load: ' + r.facilityKw + ' kW',
      'Design facility capacity: ' + r.designFacilityKw + ' kW',
      'Heat to reject: ' + r.heatKw + ' kW',
      'Design cooling capacity: ' + r.coolingDesignKw + ' kW',
      'Liquid heat: ' + r.liquidKw + ' kW',
      'Residual air heat: ' + r.residualAirKw + ' kW',
      'Liquid flow: ' + r.flowLpm + ' L/min (' + r.flowM3h + ' m3/h)',
      'CDUs at nameplate: ' + (r.cduCount ? r.cduCount + ' x ' + cduKw + ' kW' : 'not required'),
      'CDUs installed: ' + (r.cduInstalled ? r.cduInstalled + ' x ' + cduKw + ' kW' : 'not required'),
      'Airflow for residual heat: ' + r.airM3h + ' m3/h',
      'Feed: ' + r.voltage + ' V 3-phase, ' + r.feedAmps + ' A at PF ' + r.powerFactor,
      'Recommended breaker: ' + r.breakerAmps + ' A (125% continuous)',
      'Planning estimate only. Not a stamped electrical or mechanical design.'
    ].join('\n');
  }

  function download(filename, text, type) {
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
  }

  function bind(doc) {
    var form = doc.querySelector('[data-rack-calc]');
    if (!form) return;
    var out = doc.querySelector('[data-rack-out]');
    var last = null;
    function read() {
      return {
        racks: form.racks.value,
        kwPerRack: form.kwPerRack.value,
        pue: form.pue.value,
        cooling: form.cooling.value,
        liquidShare: form.liquidShare.value,
        deltaT: form.deltaT.value,
        cduKw: form.cduKw.value,
        airDeltaC: form.airDeltaC.value,
        nPlusOne: form.nPlusOne ? form.nPlusOne.checked : false,
        voltage: form.voltage ? form.voltage.value : 415
      };
    }
    function paint() {
      var r = calculate(read());
      last = r;
      out.querySelector('[data-it]').textContent = r.itKw + ' kW';
      out.querySelector('[data-fac]').textContent = r.facilityKw + ' kW';
      out.querySelector('[data-design-fac]').textContent = r.designFacilityKw + ' kW';
      out.querySelector('[data-heat]').textContent = r.heatKw + ' kW';
      out.querySelector('[data-cool-design]').textContent = r.coolingDesignKw + ' kW';
      out.querySelector('[data-liq]').textContent = r.liquidKw + ' kW';
      out.querySelector('[data-air]').textContent = r.residualAirKw + ' kW';
      out.querySelector('[data-flow]').textContent = r.flowLpm + ' L/min (' + r.flowM3h + ' m3/h)';
      out.querySelector('[data-cdu]').textContent = r.cduCount ? (r.cduCount + ' x ' + form.cduKw.value + ' kW') : 'Not required';
      out.querySelector('[data-cdu-n1]').textContent = r.cduInstalled ? (r.cduInstalled + ' x ' + form.cduKw.value + ' kW') : 'Not required';
      out.querySelector('[data-airflow]').textContent = r.airM3h.toLocaleString('en-US') + ' m3/h';
      out.querySelector('[data-density]').textContent = r.density + ' kW/rack';
      out.querySelector('[data-feed]').textContent = r.voltage + ' V 3-phase, ' + r.feedAmps + ' A';
      out.querySelector('[data-breaker]').textContent = r.breakerAmps + ' A';
      var warn = out.querySelector('[data-notes]');
      warn.textContent = r.notes.join(' ');
    }
    form.addEventListener('input', paint);
    form.addEventListener('change', paint);
    form.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        form.kwPerRack.value = btn.getAttribute('data-preset');
        if (Number(form.kwPerRack.value) >= 80) form.cooling.value = 'liquid';
        paint();
      });
    });
    var status = out.querySelector('[data-copy-status]');
    function setStatus(msg) {
      if (status) status.textContent = msg;
    }
    var copyBtn = out.querySelector('[data-copy-summary]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = summaryText(last || calculate(read()), form.cduKw.value);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { setStatus('Summary copied.'); }, function () { setStatus('Copy failed. Download CSV or JSON instead.'); });
        } else {
          setStatus('Clipboard unavailable. Download CSV or JSON instead.');
        }
      });
    }
    var csvBtn = out.querySelector('[data-export-csv]');
    if (csvBtn) {
      csvBtn.addEventListener('click', function () {
        var r = last || calculate(read());
        var rows = [
          ['field', 'value'],
          ['racks', r.racks],
          ['kwPerRack', r.kwPerRack],
          ['cooling', r.cooling],
          ['pue', r.pue],
          ['nPlusOne', r.nPlusOne],
          ['itKw', r.itKw],
          ['facilityKw', r.facilityKw],
          ['designFacilityKw', r.designFacilityKw],
          ['heatKw', r.heatKw],
          ['coolingDesignKw', r.coolingDesignKw],
          ['liquidKw', r.liquidKw],
          ['residualAirKw', r.residualAirKw],
          ['flowLpm', r.flowLpm],
          ['cduCount', r.cduCount],
          ['cduInstalled', r.cduInstalled],
          ['airM3h', r.airM3h],
          ['voltage', r.voltage],
          ['feedAmps', r.feedAmps],
          ['breakerAmps', r.breakerAmps]
        ];
        download('rack-power-summary.csv', rows.map(function (row) { return row.join(','); }).join('\n'), 'text/csv');
        setStatus('CSV downloaded.');
      });
    }
    var jsonBtn = out.querySelector('[data-export-json]');
    if (jsonBtn) {
      jsonBtn.addEventListener('click', function () {
        download('rack-power-summary.json', JSON.stringify(last || calculate(read()), null, 2), 'application/json');
        setStatus('JSON downloaded.');
      });
    }
    paint();
  }

  var api = { calculate: calculate, bind: bind, summaryText: summaryText };
  root.ASG_RACK_CALC = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { bind(document); });
    else bind(document);
  }
})(typeof window !== 'undefined' ? window : globalThis);
