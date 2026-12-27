/* Rack power and cooling planner. Planning estimates only, not a stamped design. */
(function (root) {
  'use strict';

  var WATER_CP = 4.186; // kJ/kg-K
  var AIR_RHO = 1.2; // kg/m3
  var AIR_CP = 1.005; // kJ/kg-K

  function num(v, fallback) {
    var n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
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

    var itKw = racks * kwPerRack;
    var facilityKw = itKw * pue;
    var heatKw = itKw;
    var liquidKw = heatKw * liquidShare;
    var residualAirKw = heatKw - liquidKw;
    var flowLpm = liquidKw > 0 ? (liquidKw / (WATER_CP * deltaT)) * 60 : 0;
    var cduCount = liquidKw > 0 ? Math.ceil(liquidKw / cduKw) : 0;
    var airM3h = (residualAirKw / (AIR_RHO * AIR_CP * airDeltaC)) * 3600;
    var density = kwPerRack;
    var airLimit = density > 40 && cooling === 'air';
    var cduHeadroom = cduCount ? (cduCount * cduKw) - liquidKw : 0;

    return {
      racks: racks,
      kwPerRack: kwPerRack,
      itKw: round(itKw, 1),
      facilityKw: round(facilityKw, 1),
      heatKw: round(heatKw, 1),
      liquidKw: round(liquidKw, 1),
      residualAirKw: round(residualAirKw, 1),
      flowLpm: round(flowLpm, 0),
      flowM3h: round(flowLpm * 0.06, 2),
      cduCount: cduCount,
      cduHeadroomKw: round(cduHeadroom, 1),
      airM3h: round(airM3h, 0),
      density: round(density, 1),
      pue: pue,
      cooling: cooling,
      airLimit: airLimit,
      notes: notes({ density: density, cooling: cooling, airLimit: airLimit, liquidShare: liquidShare, cduCount: cduCount, cduKw: cduKw })
    };
  }

  function notes(s) {
    var out = [];
    if (s.airLimit) out.push('Air cooling above about 40 kW per rack is usually a retrofit problem. Plan rear-door heat exchangers or direct-to-chip liquid.');
    if (s.cooling === 'liquid' && s.density >= 100) out.push('At 100 kW per rack and above, confirm busway, CDU redundancy, and leak detection before you freeze the hall layout.');
    if (s.cooling === 'liquid' && s.liquidShare < 0.7) out.push('If liquid only takes part of the heat, leftover air load still needs CRAH or in-row capacity.');
    if (s.cduCount > 0) out.push('CDU count uses nameplate capacity with no spare. Add N+1 units for maintenance.');
    return out;
  }

  function round(n, d) {
    var p = Math.pow(10, d);
    return Math.round(n * p) / p;
  }

  function bind(doc) {
    var form = doc.querySelector('[data-rack-calc]');
    if (!form) return;
    var out = doc.querySelector('[data-rack-out]');
    function read() {
      return {
        racks: form.racks.value,
        kwPerRack: form.kwPerRack.value,
        pue: form.pue.value,
        cooling: form.cooling.value,
        liquidShare: form.liquidShare.value,
        deltaT: form.deltaT.value,
        cduKw: form.cduKw.value,
        airDeltaC: form.airDeltaC.value
      };
    }
    function paint() {
      var r = calculate(read());
      out.querySelector('[data-it]').textContent = r.itKw + ' kW';
      out.querySelector('[data-fac]').textContent = r.facilityKw + ' kW';
      out.querySelector('[data-heat]').textContent = r.heatKw + ' kW';
      out.querySelector('[data-liq]').textContent = r.liquidKw + ' kW';
      out.querySelector('[data-air]').textContent = r.residualAirKw + ' kW';
      out.querySelector('[data-flow]').textContent = r.flowLpm + ' L/min (' + r.flowM3h + ' m3/h)';
      out.querySelector('[data-cdu]').textContent = r.cduCount ? (r.cduCount + ' x ' + form.cduKw.value + ' kW') : 'Not required';
      out.querySelector('[data-airflow]').textContent = r.airM3h.toLocaleString('en-US') + ' m3/h';
      out.querySelector('[data-density]').textContent = r.density + ' kW/rack';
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
    paint();
  }

  var api = { calculate: calculate, bind: bind };
  root.ASG_RACK_CALC = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { bind(document); });
    else bind(document);
  }
})(typeof window !== 'undefined' ? window : globalThis);
