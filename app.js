/* Kuleana Village showcase — interactive demo map only. No network, no storage. */
(function () {
  'use strict';

  var places = {
    library: {
      name: 'Library',
      copy: 'A quiet corner for books, records and shared stories.'
    },
    gazebo: {
      name: 'Gazebo',
      copy: 'A shady meeting point for small gatherings and a cup of tea.'
    },
    greenhouse: {
      name: 'Greenhouse',
      copy: 'Raised beds and glasshouses for seedlings, herbs and gentle gardening.'
    },
    guest: {
      name: 'Guest Cottage',
      copy: 'A welcoming stay for visitors, mentors or a neighbour who needs a room.'
    },
    kitchen: {
      name: 'Kitchen Commons',
      copy: 'A generous kitchen for shared meals and everyday hospitality.'
    },
    workshop: {
      name: 'Workshop',
      copy: 'A place for repairs, craft and learning side by side.'
    },
    pond: {
      name: 'Pond & Bridge',
      copy: 'Water, willow shade and a small bridge to slow the pace.'
    },
    boardwalk: {
      name: 'Boardwalk',
      copy: 'A sandy edge and a boardwalk for walks at the end of the day.'
    }
  };

  var pins = Array.prototype.slice.call(document.querySelectorAll('.map-pin'));
  var nameEl = document.getElementById('placeName');
  var copyEl = document.getElementById('placeCopy');
  if (!pins.length || !nameEl || !copyEl) return;

  function select(key) {
    var place = places[key];
    if (!place) return;
    nameEl.textContent = place.name;
    copyEl.textContent = place.copy;
    pins.forEach(function (pin) {
      pin.setAttribute('aria-pressed', pin.getAttribute('data-place') === key ? 'true' : 'false');
    });
  }

  pins.forEach(function (pin) {
    pin.addEventListener('click', function () {
      select(pin.getAttribute('data-place'));
    });
  });
})();
