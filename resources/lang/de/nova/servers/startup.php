<?php

return [
  // alternatively "Boot settings"
  'title' => 'Start-Einstellungen',

  'error_oops' => 'Oops!',

  'information' => [
    'title' => 'Startinformationen',
    'description' => "Zeigen Sie den Startbefehl Ihres Servers an.",
    'descriptionWithDocker' => "Zeigen Sie den Startbefehl Ihres Servers an und ändern Sie das verwendete Docker-Image.",

    'command' => 'Startbefehl',
    'image' => 'Docker-Image',
    'imageFlavorText' => 'Dies ist eine erweiterte Funktion, mit der Sie ein Docker-Image auswählen können, das beim Ausführen dieser Serverinstanz verwendet werden soll.',
    'customImageSet' => "Das Docker-Image dieses Servers wurde manuell von einem Administrator festgelegt und kann nicht über diese Benutzeroberfläche geändert werden.",
  ],

  'variables' => [
    'title' => 'Variablen',
    'description' => "Diese Variablen werden vom Installationsprozess des Servers verwendet. Wenn Sie Ihre Änderungen anwenden möchten, müssen Sie den Server möglicherweise neu installieren.",
  ],
];