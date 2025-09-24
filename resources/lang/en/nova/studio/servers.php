<?php

return [
  'title' => 'Servers',
  'subtitle' => 'Configure the server pages to your heart\'s desire.',

  'serverId' => 'Show server ID',
  'serverIdFlavorText' => 'Shows the server ID as an extra card in the server console.',

  'normalizeCpu' => 'Normalize CPU percentage',
  'normalizeCpuFlavorText' => 'Shows CPU usage as a percentage with a maximum of 100%, rather than displaying usage relative to the container\'s underlying CPU limit.',

  // they're not really interactive rn but the feature is internally called interactiveGraphs so
  'interactiveGraphs' => 'Detailed graphs',
  'interactiveGraphsFlavorText' => "Shows usage graphs with more detail, closer to Pterodactyl's stock graphs.",
];
