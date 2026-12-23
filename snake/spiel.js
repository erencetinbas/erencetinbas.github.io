"use strict";
(() => {
  // ../../../mnt/user-data/outputs/website/snake/views/GameView.js
  var GameView = class {
    #menuContainer;
    #optionsContainer;
    #creditsContainer;
    #muteButton;
    #volumeLabel;
    #backToMenuButton;
    #backButtonCredits;
    #ctx;
    #canvas;
    #canvasSize;
    #gridSize;
    #lives;
    #portalPotionsDisplay;
    #snakeHealth;
    #playarea;
    #volumeSlider;
    constructor(gameController2) {
      this.gameController = gameController2;
      this.audioController = gameController2.GetAudioController();
      this.Initialisation();
    }
    Initialisation() {
      this.#menuContainer = document.getElementById("menu-container");
      this.#optionsContainer = document.getElementById("options-container");
      this.#creditsContainer = document.getElementById("credits-container");
      this.#muteButton = document.getElementById("muteButton");
      this.#volumeLabel = document.getElementById("volumeLabel");
      this.#backToMenuButton = document.getElementById("backToMenuButton");
      this.#backButtonCredits = document.getElementById("backButtonCredits");
      this.#lives = document.getElementById("livesContainer");
      this.#portalPotionsDisplay = document.getElementById("portalPotionsContainer");
      this.#snakeHealth = document.getElementById("snakeHealth");
      this.#volumeSlider = document.getElementById("volumeSlider");
      this.#volumeSlider.addEventListener("input", this.audioController.SetBackgroundMusicWithEvent.bind(this.audioController));
      document.getElementById("startButton").addEventListener("click", this.gameController.StartGame.bind(this.gameController));
      this.#backToMenuButton.addEventListener("click", this.gameController.SwitchGameToMenu.bind(this.gameController));
      document.getElementById("optionsButton").addEventListener("click", this.SwitchMenuToOptions.bind(this));
      document.getElementById("backButton").addEventListener("click", this.SwitchOptionsToMenu.bind(this));
      document.getElementById("backButtonCredits").addEventListener("click", this.SwitchCreditsToMenu.bind(this));
      document.getElementById("creditsButton").addEventListener("click", this.SwitchMenuToCredits.bind(this));
      this.#muteButton.addEventListener("click", this.audioController.MuteUnmuteBackgroundMusic.bind(this.audioController));
      this.#menuContainer.addEventListener("click", this.audioController.PlayBackgroundMusic.bind(this.audioController));
      document.addEventListener("keydown", this.gameController.SetSnakeDirectionFromInput.bind(this.gameController));
      console.log("GameView Initialisierung wurde ausgeführt");
    }
    //---Methoden zum Zeichnen einer Animation über Sprite Sheets, die Animationen enthalten-------------
    //---Methoden für eine definierte Position (GridSize)-------------------------------------------------------------------
    // Zeichnen einer Momentaufnahme aus dem MovementSprite / Hier werden die Teile durch Iteration nacheinander ausgewählt
    DrawIdleClippingImage(model, clippingX, clippingY) {
      let clippingWidth = model.GetSprite().GetImageGap();
      let clippingHeight = model.GetSprite().GetImageGap();
      let sprite = model.GetSprite().GetImage();
      this.ResetCanvasWithBackgroundOnPosition(model.GetPosition());
      this.#ctx.drawImage(sprite, clippingX, clippingY, clippingWidth, clippingHeight, model.GetPosition().x, model.GetPosition().y, this.#gridSize, this.#gridSize);
    }
    // Zeichnen einer Momentaufnahme aus dem PickUpSprite / Hier werden die Teile spezifisch ausgewählt
    DrawPickUpClippingImage(model, part, clippingX, clippingY) {
      let clippingWidth = model.GetSprite().GetImageGap();
      let clippingHeight = model.GetSprite().GetImageGap();
      let sprite = model.GetSprite().GetImage();
      this.ResetCanvasWithBackgroundOnPosition(part.GetPosition());
      this.#ctx.drawImage(sprite, clippingX, clippingY, clippingWidth, clippingHeight, part.GetPosition().x, part.GetPosition().y, this.#gridSize, this.#gridSize);
    }
    // Methode zum Zeichnen des Hintergrundes auf eine Position / Es wird das Anfangsbild in /images benutzt! > Besser wenn das aktuelle Bild benutzt werden könnte.
    DrawBackGroundOnPosition(position) {
      this.#ctx.drawImage(this.#playarea.GetConfig().areaImage, position.x, position.y, this.#gridSize, this.#gridSize, position.x, position.y, this.#gridSize, this.#gridSize);
    }
    //Löscht eine Position auf dem Canvas
    ResetCanvasOnPosition(position) {
      this.#ctx.clearRect(position.x, position.y, this.#gridSize, this.#gridSize);
    }
    //Zeichne einen aktiven Filter auf eine bestimmte Position
    DrawColorFilterOnPosition(position) {
      let color = this.#playarea.GetFilter().GetColor();
      this.#ctx.fillStyle = color;
      this.#ctx.fillRect(position.x, position.y, this.#gridSize, this.#gridSize);
    }
    // Löscht ein Element nach GridSize auf dem Spielfeld 
    ResetCanvasWithBackgroundOnPosition(position) {
      this.ResetCanvasOnPosition(position);
      this.DrawBackGroundOnPosition(position);
      if (this.#playarea.FilterisActive()) {
        this.DrawColorFilterOnPosition(position);
      }
    }
    //---Methoden für eine festgelegte Area-----------------------------------------------------
    DrawIdleClippingImageOnArea(model, clippingX, clippingY) {
      let clippingWidth = model.GetSprite().GetImageGap();
      let clippingHeight = model.GetSprite().GetImageGap();
      let sprite = model.GetSprite().GetImage();
      this.ResetCanvasWithBackgroundOnArea(model.GetArea());
      this.#ctx.drawImage(sprite, clippingX, clippingY, clippingWidth, clippingHeight, model.GetPosition().x, model.GetPosition().y, model.GetArea().GetGridSize(), model.GetArea().GetGridSize());
    }
    DrawBackGroundOnArea(area) {
      this.#ctx.drawImage(this.#playarea.GetConfig().areaImage, area.GetStartPosition().x, area.GetStartPosition().y, area.GetGridSize(), area.GetGridSize(), area.GetStartPosition().x, area.GetStartPosition().y, area.GetGridSize(), area.GetGridSize());
    }
    ResetCanvasOnArea(area) {
      this.#ctx.clearRect(area.GetStartPosition().x, area.GetStartPosition().y, area.GetGridSize(), area.GetGridSize());
    }
    DrawColorFilterOnArea(area) {
      let color = this.#playarea.GetFilter().GetColor();
      this.#ctx.fillStyle = color;
      this.#ctx.fillRect(area.GetStartPosition().x, area.GetStartPosition().y, area.GetGridSize(), area.GetGridSize());
    }
    // Löscht ein Element nach GridSize auf dem Spielfeld 
    ResetCanvasWithBackgroundOnArea(area) {
      this.ResetCanvasOnArea(area);
      this.DrawBackGroundOnArea(area);
      if (this.#playarea.FilterisActive()) {
        this.DrawColorFilterOnArea(area);
      }
    }
    //---Methoden für das gesamte Spielfeld-----------------------------------------------------
    // Setzt das Spielfeld / Canvas zum Verändern der Visuellen Elemente
    SetNewPlayArea(playarea) {
      this.#playarea = playarea;
      this.#canvas = playarea.GetCanvas();
      this.#gridSize = playarea.GetGridSize();
      this.#canvasSize = playarea.GetCanvasSize();
      this.#ctx = this.#canvas.getContext("2d");
    }
    // Löscht alle Elemente und zeichnet dann ein neues Hintergrund auf das Spielfeld + Filter
    ResetCanvasWithBackground() {
      this.ResetCanvas();
      this.DrawAreaBackground();
      if (this.#playarea.FilterisActive()) {
        this.DrawColorFilterOnPlayArea(this.#playarea.GetFilter());
      }
    }
    //Löscht alle Elemente auf dem Spielfeld
    ResetCanvas() {
      this.#ctx.clearRect(0, 0, this.#canvas.width, this.#canvas.height);
    }
    // Zeichnet den Hintergrund eines Levels und einen Filter falls eines aktiv ist auf das gesamte Spielfeld
    DrawAreaBackground() {
      let image = this.#playarea.GetConfig().areaImage;
      this.#ctx.drawImage(image, 0, 0, this.#canvasSize, this.#canvasSize);
      if (this.#playarea.FilterisActive()) {
        this.DrawColorFilterOnPlayArea(this.#playarea.GetFilter());
      }
    }
    DrawImageWithCanvasSize(config) {
      let image = config.areaImage;
      this.#ctx.drawImage(image, 0, 0, this.#canvasSize, this.#canvasSize);
    }
    // Zeichnet einen Filter auf das Spielfeld
    DrawColorFilterOnPlayArea(filter) {
      let color = filter.GetColor();
      this.#ctx.fillStyle = color;
      this.#ctx.fillRect(0, 0, this.#canvasSize, this.#canvasSize);
    }
    DrawTransitionClippingImage(animation) {
      let clippingLength = animation.GetClippingLength();
      let clippingImage = animation.GetTransitionImage();
      this.#ctx.drawImage(clippingImage, 0, 0, clippingLength, clippingLength, 0, 0, clippingLength, clippingLength);
    }
    //----------------------------------------------------------------------------------------
    // Zeigt das Spiel und versteckt das Hauptmenü
    SwitchMenuToGame() {
      this.SetMenuNotVisable();
      this.SetGameCanvasVisable();
      this.SetBackToMenuButtonVisable();
      this.AddGameDesignLogos();
      this.SetLivesVisable();
      this.SetPortalPotionsVisable();
      this.SetSnakeHealthVisable();
    }
    // Zeigt die Optionen und versteckt das Hauptmenü
    SwitchMenuToOptions() {
      this.SetMenuNotVisable();
      this.SetOptionsVisable();
      this.SetLivesNotVisable();
    }
    // Zeigt das Hauptmenü und versteckt die Optionen
    SwitchOptionsToMenu() {
      this.SetOptionsNotVisable();
      this.SetMenuVisable();
      this.SetLivesNotVisable();
    }
    // Zeigt die Credits und versteckt das Hauptmenü
    SwitchMenuToCredits() {
      this.SetMenuNotVisable();
      this.SetCreditsVisable();
      this.SetLivesNotVisable();
    }
    //Zeigt das Hauptmenü und versteckt die Credits
    SwitchCreditsToMenu() {
      this.SetCreditsNotVisable();
      this.SetMenuVisable();
      this.SetLivesNotVisable();
    }
    // Zeigt das Hauptmenü und versteckt das Spiel
    SwitchGameToMenu() {
      this.SetMenuVisable();
      this.SetGameCanvasNotVisable();
      this.SetBackToMenuButtonNotVisable();
      this.RemoveGameDesignLogos();
      this.SetLivesNotVisable();
      this.SetPortalPotionsNotVisable();
      this.SetSnakeHealthNotVisable();
    }
    //---Buttons---------------------------------------
    //BackToMenuButton
    SetBackToMenuButtonVisable() {
      this.#backToMenuButton.style.display = "block";
    }
    SetBackToMenuButtonNotVisable() {
      this.#backToMenuButton.style.display = "none";
    }
    //---Menu-------------------------------------------
    //GameMenu
    SetMenuNotVisable() {
      this.#menuContainer.style.display = "none";
    }
    SetMenuVisable() {
      this.#menuContainer.style.display = "block";
    }
    //MenuOptions
    SetOptionsVisable() {
      this.#optionsContainer.style.display = "block";
    }
    SetOptionsNotVisable() {
      this.#optionsContainer.style.display = "none";
    }
    SetCreditsNotVisable() {
      this.#creditsContainer.style.display = "none";
    }
    SetCreditsVisable() {
      this.#creditsContainer.style.display = "block";
    }
    SetCredits;
    //---Music Labels in Options----------------------------
    UpdateMuteUnmuteLabel(music) {
      if (music.IsActive()) {
        this.#muteButton.textContent = "Sound: Mute";
      } else {
        this.#muteButton.textContent = "Sound: Unmute";
      }
    }
    UpdateVolumeLabel(music) {
      this.#volumeLabel.textContent = `${music.GetPercentVolume()}%`;
    }
    //---Canvas-------------------------------------------------------
    //GameCanvas
    SetGameCanvasVisable() {
      document.getElementById("gameCanvas").style.display = "block";
      document.getElementById("score").style.display = "block";
    }
    SetGameCanvasNotVisable() {
      document.getElementById("gameCanvas").style.display = "none";
      document.getElementById("score").style.display = "none";
    }
    //---DefaultDesign--------------------------------------------------------
    // Logo-Anpassungen    
    AddGameDesignLogos() {
      document.querySelector(".logo").classList.add("logo-small");
      document.querySelector(".logo2").classList.add("logo2-small");
    }
    RemoveGameDesignLogos() {
      document.querySelector(".logo").classList.remove("logo-small");
      document.querySelector(".logo2").classList.remove("logo2-small");
    }
    //---Aktivieren oder Deaktivieren Visueller Spiel Elemente-----------------
    ActivateMushroomEffect() {
      this.#canvas.classList.add("mushroom-active");
    }
    DeactivateMushroomEffect() {
      this.#canvas.classList.remove("mushroom-active");
    }
    ActivateBugEffect() {
      this.#canvas.classList.add("bugActive");
    }
    DeactivateBugEffect() {
      this.#canvas.classList.remove("bugActive");
    }
    //---Methoden zum Zeichnen des Tausendfüßlers-----------------------------------  
    DrawCentipedeEndposition(centipedeEndpositions) {
      if (centipedeEndpositions.length != 0) {
        this.#ctx.drawImage(centipedeEndpositions[0].GetSprite()[0], centipedeEndpositions[centipedeEndpositions.length - 1].GetPosition().x, centipedeEndpositions[centipedeEndpositions.length - 1].GetPosition().y, this.#gridSize, this.#gridSize);
        if (centipedeEndpositions.length > 1) {
          for (let i = 0; i <= centipedeEndpositions.length - 2; i++) {
            if (centipedeEndpositions[i] != void 0) {
              this.#ctx.drawImage(centipedeEndpositions[0].GetSprite()[1], centipedeEndpositions[i].GetPosition().x, centipedeEndpositions[i].GetPosition().y, this.#gridSize, this.#gridSize);
            }
          }
        }
      }
    }
    DrawCentipede(centipedes) {
      if (centipedes.length != 0) {
        switch (centipedes.GetBody()[0].GetMovement()) {
          case "right":
            this.#ctx.drawImage(centipedes.GetCentipedeSprite()[0], centipedes.GetBody()[0].GetPosition().x, centipedes.GetBody()[0].GetPosition().y, this.#gridSize, this.#gridSize);
            break;
          case "left":
            this.#ctx.drawImage(centipedes.GetCentipedeSprite()[1], centipedes.GetBody()[0].GetPosition().x, centipedes.GetBody()[0].GetPosition().y, this.#gridSize, this.#gridSize);
            break;
          case "up":
            this.#ctx.drawImage(centipedes.GetCentipedeSprite()[2], centipedes.GetBody()[0].GetPosition().x, centipedes.GetBody()[0].GetPosition().y, this.#gridSize, this.#gridSize);
            break;
          case "down":
            this.#ctx.drawImage(centipedes.GetCentipedeSprite()[3], centipedes.GetBody()[0].GetPosition().x, centipedes.GetBody()[0].GetPosition().y, this.#gridSize, this.#gridSize);
            break;
        }
        if (centipedes.GetBody().length > 1) {
          for (let i = 1; i <= centipedes.GetBody().length - 1; i++) {
            if (centipedes.GetBody()[i] != void 0) {
              if (centipedes.GetBody()[i].GetPosition().x === centipedes.GetTurningPoint().x && centipedes.GetBody()[i].GetPosition().y === centipedes.GetTurningPoint().y) {
                switch (centipedes.GetDirection() + centipedes.GetTurningDirection()) {
                  case "rightup":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[8], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "rightdown":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[9], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "leftup":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[6], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "leftdown":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[7], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "upright":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[7], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "upleft":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[9], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "downright":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[6], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "downleft":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[8], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                }
              } else {
                switch (centipedes.GetBody()[i].GetMovement()) {
                  case "right":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[4], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "left":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[4], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "up":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[5], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                  case "down":
                    this.#ctx.drawImage(centipedes.GetCentipedeSprite()[5], centipedes.GetBody()[i].GetPosition().x, centipedes.GetBody()[i].GetPosition().y, this.#gridSize, this.#gridSize);
                    break;
                }
              }
            }
          }
        }
      }
    }
    DrawScore(score) {
      document.getElementById("score").textContent = `Score: ${score}`;
    }
    DrawSnakeHealth(snake) {
      let status = snake.GetStatus();
      let health = status.GetHealth();
      this.#snakeHealth.textContent = `HP (${health} / 100)`;
    }
    SetSnakeHealthVisable() {
      this.#snakeHealth.style.display = "block";
    }
    SetSnakeHealthNotVisable() {
      this.#snakeHealth.style.display = "none";
    }
    //Methoden für die Lebensanzeige:
    //Lebensanzeige wird in dieser Methode dynamisch aktualisiert
    UpdateLivesDisplay(lives) {
      if (this.livesShown === lives.GetRemainingLives()) return;
      this.livesShown = lives.GetRemainingLives();
      this.#lives.innerHTML = "";
      for (let i = 0; i < lives.GetRemainingLives(); i++) {
        const lifeIcon = document.createElement("img");
        lifeIcon.src = "images/Herz.gif";
        lifeIcon.alt = "Life";
        this.#lives.appendChild(lifeIcon);
      }
    }
    SetLivesVisable() {
      this.#lives.style.display = "block";
    }
    SetLivesNotVisable() {
      this.#lives.style.display = "none";
    }
    DrawRainDrop(drop) {
      this.#ctx.strokeStyle = drop.GetColor();
      this.#ctx.lineWidth = 10;
      this.#ctx.beginPath();
      this.#ctx.moveTo(drop.GetPosition().x, drop.GetPosition().y);
      this.#ctx.lineTo(drop.GetPosition().x + drop.GetLength() * 0.3, drop.GetPosition().y + drop.GetLength());
      this.#ctx.stroke();
    }
    UpdatePortalPotionsDisplay(portalPotions) {
      if (this.potionsShown === portalPotions.length) return;
      this.potionsShown = portalPotions.length;
      this.#portalPotionsDisplay.innerHTML = "";
      portalPotions.forEach((potion) => {
        const potionImage = document.createElement("img");
        potionImage.src = "images/PlayArea/PortalPotion40.gif";
        potionImage.alt = "Potion";
        this.#portalPotionsDisplay.appendChild(potionImage);
      });
    }
    SetPortalPotionsVisable() {
      this.#portalPotionsDisplay.style.display = "block";
    }
    SetPortalPotionsNotVisable() {
      this.#portalPotionsDisplay.style.display = "none";
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Math/Position.js
  var Position = class {
    constructor(x, y) {
      this.x = x;
      this.y = y;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Sprite/Sprite.js
  var Sprite = class {
    constructor(image, gap, maxrow, maxcolumn) {
      this.image = image;
      this.imagegap = gap;
      this.maxrow = maxrow;
      this.maxcolumn = maxcolumn;
    }
    GetImage() {
      return this.image;
    }
    GetImageGap() {
      return this.imagegap;
    }
    GetMaxRow() {
      return this.maxrow;
    }
    GetMaxColumn() {
      return this.maxcolumn;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Sprite/IdleSprite.js
  var IdleSprite = class extends Sprite {
    constructor(image, gap, maxrow, maxcolumn) {
      super(image, gap, maxrow, maxcolumn);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Sprite/PickUpSprite.js
  var PickUpSprite = class extends Sprite {
    constructor(image, gap, maxrow, maxcolumn) {
      super(image, gap, maxrow, maxcolumn);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Sprite/MovementSprite.js
  var MovementSprite = class extends Sprite {
    constructor(image, gap, maxrow, maxcolumn) {
      super(image, gap, maxrow, maxcolumn);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Math/Direction.js
  var Direction = class {
    constructor(x, y) {
      this.x = x;
      this.y = y;
    }
    EqualsDirection(direction) {
      if (this.x == direction.x && this.y == direction.y) {
        return true;
      } else {
        return false;
      }
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Interface/Movement.js
  var Movement = class {
    constructor() {
      this.GetActualMovement = function() {
      };
      this.SetActualMovement = function() {
      };
      this.GetLastMovement = function() {
      };
      this.SetLastMovement = function() {
      };
      this.IsSwitchingDirection = function() {
      };
      this.SetSwitchingDirection = function() {
      };
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Interface/Interface.js
  var Interface = class {
    static ImplementsInterface(model, importInterface) {
      for (const property in importInterface) {
        if (!(property in model) || typeof model[property] !== typeof importInterface[property]) {
          return false;
        }
      }
      return true;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Snake/SnakeStatus.js
  var SnakeStatus = class {
    #health;
    #bugEffect;
    #mushroomEffect;
    #damageCooldownEffect;
    #actualMovement;
    #lastMovement;
    #edgeMovement;
    #switchDirection;
    constructor(movement) {
      this.#actualMovement = movement;
      this.#switchDirection = false;
      this.#health = 100;
      this.ImplementsInterface();
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Movement())) {
        this.hasMovement = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Movement"));
      }
    }
    SetHealth(health) {
      this.#health = health;
    }
    GetHealth() {
      return this.#health;
    }
    //--Effekte---------------------------------------------------------
    SetDamageCooldownEffect(effect) {
      this.#damageCooldownEffect = effect;
    }
    GetDamageCooldownEffect() {
      return this.#damageCooldownEffect;
    }
    SetMushroomEffect(effect) {
      this.#mushroomEffect = effect;
    }
    GetMushroomEffect() {
      return this.#mushroomEffect;
    }
    SetBugEffect(effect) {
      this.#bugEffect = effect;
    }
    GetBugEffect() {
      return this.#bugEffect;
    }
    //---Bewegung-----------------------------------------------------------
    SetActualMovement(actualMovement) {
      this.#actualMovement = actualMovement;
    }
    GetActualMovement() {
      return this.#actualMovement;
    }
    SetLastMovement(movement) {
      this.#lastMovement = movement;
    }
    GetLastMovement() {
      return this.#lastMovement;
    }
    SetEdgeMovement(movement) {
      this.#edgeMovement = movement;
    }
    GetEdgeMovement() {
      return this.#edgeMovement;
    }
    //---Richtung-------------------------------------------------------------
    SetSwitchingDirection(isSwitching) {
      this.#switchDirection = isSwitching;
    }
    IsSwitchingDirection() {
      return this.#switchDirection;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Interface/Moveable.js
  var Moveable = class {
    constructor() {
      this.GetDirection = function() {
      };
      this.SetDirection = function() {
      };
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Snake/SnakePart.js
  var SnakePart = class {
    #position;
    #movement;
    #direction;
    constructor(position, movement, direction) {
      this.#position = position;
      this.#direction = direction;
      this.#movement = movement;
      this.ImplementsInterface();
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Moveable())) {
        this.IsMoveable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Moveable"));
      }
    }
    SetPosition(position) {
      this.#position = position;
    }
    GetPosition() {
      return this.#position;
    }
    SetMovement(movement) {
      this.#movement = movement;
    }
    GetMovement() {
      return this.#movement;
    }
    SetDirection(direction) {
      return this.#direction = direction;
    }
    GetDirection() {
      return this.#direction;
    }
    IsEdge() {
      if (this.#movement == "RightUp" || this.#movement == "LeftUp" || this.#movement == "RightDown" || this.#movement == "LeftDown") {
        return true;
      }
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Interface/Animable.js
  var Animable = class {
    constructor() {
      this.GetAnimation = function() {
      };
      this.SetAnimation = function() {
      };
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Snake/Snake.js
  var Snake = class {
    #status;
    #snakeBody;
    #direction;
    #snakeColor;
    #snakeSprite;
    #lastTail;
    #animation;
    constructor(direction, sprite, movement) {
      this.#status = new SnakeStatus();
      this.#snakeSprite = sprite;
      this.#snakeBody = [];
      this.#direction = direction;
      this.#status.SetActualMovement(movement);
      this.#snakeColor = "purple";
      this.ImplementsInterface();
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Moveable())) {
        this.IsMoveable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Moveable"));
      }
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
    }
    GetStatus() {
      return this.#status;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
    GetBody() {
      return this.#snakeBody;
    }
    ResetBody() {
      this.#snakeBody = [];
    }
    GetColor() {
      return this.#snakeColor;
    }
    GetSprite() {
      return this.#snakeSprite;
    }
    SetDirection(direction) {
      this.#direction = direction;
    }
    GetDirection() {
      return this.#direction;
    }
    SetLastTail(tail) {
      this.#lastTail = tail;
    }
    GetLastTail() {
      return this.#lastTail;
    }
    //---Movement Setter und Getter
    SetActualMovement(actualMovement) {
      this.#status.SetActualMovement(actualMovement);
    }
    GetActualMovement() {
      return this.#status.GetActualMovement();
    }
    //---------------------------------------------
    SetLastMovement(movement) {
      this.#status.SetLastMovement(movement);
    }
    GetLastMovement() {
      return this.#status.GetLastMovement();
    }
    //----------------------------------------------
    SetEdgeMovement(movement) {
      this.#status.SetEdgeMovement(movement);
    }
    GetEdgeMovement() {
      return this.#status.GetEdgeMovement();
    }
    //----------------------------------------------
    SetSwitchingDirection(boolean) {
      this.#status.SetSwitchingDirection(boolean);
    }
    IsSwitchingDirection() {
      return this.#status.IsSwitchingDirection();
    }
    //---Zugriff auf Effekte------------------------------------
    HasDamageCooldownEffect() {
      if (this.#status.GetDamageCooldownEffect()) {
        return this.#status.GetDamageCooldownEffect().IsActive();
      }
      return false;
    }
    HasBugEffect() {
      if (this.#status.GetBugEffect()) {
        return this.#status.GetBugEffect().IsActive();
      }
      return false;
    }
    HasMushroomEffect() {
      if (this.#status.GetMushroomEffect()) {
        return this.#status.GetMushroomEffect().IsActive();
      }
      return false;
    }
    //---Erzeugen eines neuen Snake Parts
    GetNewSnakePart(position, movement) {
      return new SnakePart(position, movement);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Raindrop.js
  var Raindrop = class {
    #position;
    #length;
    #speed;
    #color;
    constructor(position, length, color) {
      this.#position = position;
      this.#length = length;
      this.#speed = 8;
      this.#color = color;
    }
    SetPosition(position) {
      this.#position = position;
    }
    GetPosition() {
      return this.#position;
    }
    GetLength() {
      return this.#length;
    }
    GetSpeed() {
      return this.#speed;
    }
    GetColor() {
      return this.#color;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Rain.js
  var Rain = class {
    #lastRaindrops;
    #raindrops;
    #numberOfDrops;
    #duration;
    #filterColor;
    #animation;
    #timeout;
    constructor(duration) {
      this.#duration = duration;
      this.#raindrops = [];
      this.#lastRaindrops = [];
      this.#numberOfDrops = 60;
      this.#filterColor = "rgba(0, 0, 0, 0.1)";
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
    }
    SetTimeout(timeout) {
      this.#timeout = timeout;
    }
    GetTimeout() {
      return this.#timeout;
    }
    GetNumberOfDrops() {
      return this.#numberOfDrops;
    }
    GetRaindrops() {
      return this.#raindrops;
    }
    SetLastRaindrops(raindrop) {
      this.#lastRaindrops.push(raindrop);
    }
    GetLastRaindrops() {
      return this.#lastRaindrops;
    }
    GetDuration() {
      return this.#duration;
    }
    GetFilterColor() {
      return this.#filterColor;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
    GetNewRainDrop(position, length, color) {
      return new Raindrop(position, length, color);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Portal.js
  var Portal = class {
    #portalSprite;
    #position;
    #area;
    #isActive;
    #animation;
    #timeout;
    constructor(area, portalSprite) {
      this.#portalSprite = portalSprite;
      this.#area = area;
      this.#position = area.GetStartPosition();
      this.#isActive = true;
      this.isFullRemoveable = true;
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
    }
    SetActive(active) {
      this.#isActive = active;
    }
    IsActive() {
      return this.#isActive;
    }
    GetArea() {
      return this.#area;
    }
    GetPosition() {
      return this.#position;
    }
    GetSprite() {
      return this.#portalSprite;
    }
    SetTimeout(timeout) {
      this.#timeout = timeout;
    }
    GetTimeout() {
      return this.#timeout;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PortalPotion.js
  var PortalPotion = class {
    #position;
    #area;
    #sprite;
    #displayImage;
    #animation;
    constructor(area, sprite, displayImage) {
      this.#area = area;
      this.#position = area.GetStartPosition();
      this.#sprite = sprite;
      this.#displayImage = displayImage;
      this.ImplementsInterface();
      this.isFullRemoveable = true;
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
    }
    GetPosition() {
      return this.#position;
    }
    GetArea() {
      return this.#area;
    }
    GetSprite() {
      return this.#sprite;
    }
    GetDisplayImage() {
      return this.#displayImage;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Filter.js
  var Filter = class {
    #color;
    constructor(color) {
      this.#color = color;
    }
    GetColor() {
      return this.#color;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/CentipedeEndPosition.js
  var CentipedeEndPosition = class {
    #position;
    #sprite;
    constructor(position, sprite) {
      this.#position = position;
      this.#sprite = [
        this.CreateNewImage("images/Centipede/Centipede_head_warning_left.gif"),
        this.CreateNewImage("images/Centipede/Centipede_body_warning_right.gif")
      ];
    }
    GetPosition() {
      return this.#position;
    }
    GetSprite() {
      return this.#sprite;
    }
    CreateNewImage(source) {
      let img = new Image();
      img.src = source;
      return img;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/CentipedePart.js
  var CentipedePart = class {
    #position;
    #movement;
    constructor(position, movement) {
      this.#movement = movement;
      this.#position = position;
    }
    SetPosition(position) {
      this.#position = position;
    }
    GetPosition() {
      return this.#position;
    }
    SetMovement(movement) {
      this.#movement = movement;
    }
    GetMovement() {
      return this.#movement;
    }
    IsEdge() {
      if (this.#movement == "RightUp" || this.#movement == "LeftUp" || this.#movement == "RightDown" || this.#movement == "LeftDown") {
        return true;
      }
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Centipede.js
  var Centipede = class {
    #direction;
    #turningPoint;
    #turningDirection;
    #centipedeBody;
    #centipedeSprite;
    constructor(x, y, direction, turningPoint, turningDirection, centipedeSprite) {
      this.#centipedeBody = [new CentipedePart(new Position(x, y), direction)];
      this.#direction = direction;
      this.#turningPoint = turningPoint;
      this.#turningDirection = turningDirection;
      this.#centipedeSprite = centipedeSprite;
    }
    GetBody() {
      return this.#centipedeBody;
    }
    GetDirection() {
      return this.#direction;
    }
    GetTurningPoint() {
      return this.#turningPoint;
    }
    GetTurningDirection() {
      return this.#turningDirection;
    }
    GetCentipedeSprite() {
      return this.#centipedeSprite;
    }
    GetNewCentipedePart(position, movement) {
      return new CentipedePart(position, movement);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Music/Music.js
  var Music = class {
    #source;
    #title;
    #volume;
    #percentVolume;
    #active;
    constructor(title, source) {
      this.#active = false;
      this.#volume = 0;
      this.#percentVolume = 0;
      this.#title = title;
      this.#source = source;
    }
    IsActive() {
      return this.#active;
    }
    GetTitle() {
      return this.#title;
    }
    GetVolume() {
      return this.#volume;
    }
    GetPercentVolume() {
      return this.#percentVolume;
    }
    GetSource() {
      return this.#source;
    }
    SetVolume(volume) {
      this.#volume = volume;
    }
    SetPercentVolume(percentVolume) {
      this.#percentVolume = percentVolume;
    }
    SetActive() {
      this.#active = true;
    }
    DisableActive() {
      this.#active = false;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/controllers/AudioController.js
  var AudioController = class {
    #activeMusic;
    #backgroundMusic;
    #eatingSoundElement;
    #eatingSoundModel;
    #collisionSoundElement;
    #collisionSoundModel;
    constructor(gameController2) {
      this.gameController = gameController2;
      this.#backgroundMusic = document.getElementById("backgroundMusic");
      this.#activeMusic = new Music("Keine Hintergrundmusik", "");
      this.#eatingSoundElement = document.getElementById("eatingSound");
      this.#eatingSoundModel = new Music("EatingSound", "music/eatingSound.mp3");
      this.#collisionSoundElement = document.getElementById("collisionSound");
      this.#collisionSoundModel = new Music("collisionSound", "music/collisionSound.mp3");
    }
    SetBackgroundMusicWithEvent(event) {
      this.SetBackgroundMusicVolume(event.target.value);
    }
    //Setzen der Hintergrundmusik Lautstärke
    SetBackgroundMusicVolume(percentVolume) {
      this.#activeMusic.SetPercentVolume(percentVolume);
      let volume = percentVolume / 100;
      this.#backgroundMusic.volume = volume;
      this.#activeMusic.SetVolume(volume);
      this.gameController.UpdateVolumeLabel(this.#activeMusic);
    }
    // Lautstärke um 10% erhöhen
    SetBackgroundMusicVolumeUP() {
      if (!this.#backgroundMusic.muted) {
        let volume = Math.min(this.#backgroundMusic.volume + 0.1, 1);
        this.#backgroundMusic.volume = volume;
        this.#activeMusic.SetVolume(volume);
        let percentVolume = Math.round(volume * 100);
        this.#activeMusic.SetPercentVolume(percentVolume);
        this.gameController.UpdateVolumeLabel(this.#activeMusic);
      }
    }
    // Lautstärke um 10% reduzieren
    SetBackgroundMusicVolumeDOWN() {
      if (!this.#backgroundMusic.muted) {
        let volume = Math.max(this.#backgroundMusic.volume - 0.1, 0);
        this.#backgroundMusic.volume = volume;
        this.#activeMusic.SetVolume(volume);
        let percentVolume = Math.round(volume * 100);
        this.#activeMusic.SetPercentVolume(percentVolume);
        this.gameController.UpdateVolumeLabel(this.#activeMusic);
      }
    }
    // Abspielen der Hintergrundmusik
    PlayBackgroundMusic() {
      try {
        this.#backgroundMusic.play();
        this.#activeMusic.SetActive();
      } catch (error) {
        console.error("Autoplay blockiert. Musik startet erst nach einer Benutzerinteraktion.");
      }
    }
    // Stummschaltung: Musik ein-/ausschalten
    MuteUnmuteBackgroundMusic() {
      if (this.#backgroundMusic.muted == true) {
        this.#backgroundMusic.muted = false;
        this.#activeMusic.SetActive();
      } else {
        this.#backgroundMusic.muted = true;
        this.#activeMusic.DisableActive();
      }
      this.gameController.UpdateMuteUnmuteLabel(this.#activeMusic);
    }
    //Spielt einen Sound ab der an ein Fressgeräusch erinnert
    PlayEatingSound() {
      if (this.#eatingSoundElement) {
        this.#eatingSoundElement.volume = this.#backgroundMusic.volume;
        this.#eatingSoundElement.currentTime = 0;
        this.#eatingSoundElement.play();
        this.#eatingSoundModel.SetActive();
        this.#eatingSoundElement.onended = function() {
          this.#eatingSoundModel.DisableActive();
        }.bind(this);
      }
    }
    //Spielt einen Sound ab der an eine Kollision 16 Bit Stil erinnert
    PlayCollisionSound() {
      if (this.#collisionSoundElement) {
        if (!this.#backgroundMusic.paused) {
          this.#backgroundMusic.pause();
        }
        this.#collisionSoundElement.volume = this.#backgroundMusic.volume;
        this.#collisionSoundElement.currentTime = 0;
        this.#collisionSoundElement.play();
        this.#collisionSoundModel.SetActive();
        this.#collisionSoundElement.onended = function() {
          this.#collisionSoundModel.DisableActive();
          this.#backgroundMusic.play();
        }.bind(this);
      }
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Lives.js
  var Lives = class {
    #remainingLives;
    #maxLives;
    #initialLives;
    constructor(initialLives = 3) {
      this.#maxLives = initialLives;
      this.#initialLives = initialLives;
      this.#remainingLives = initialLives;
    }
    //gibt die Anzahl der verbleibenen Leben zurück
    GetRemainingLives() {
      return this.#remainingLives;
    }
    //gibt die maximale Anzahl an Leben zurück
    GetMaxLives() {
      return this.#maxLives;
    }
    //reduziert die Anzahl der Leben um 1, aber nicht unter 0
    LoseLife() {
      if (this.#remainingLives > 0) {
        this.#remainingLives--;
      }
      return this.#remainingLives;
    }
    //erhöht die Anzahl der Leben um 1, aber nicht über das Maximum
    GainLife() {
      if (this.#remainingLives < this.#maxLives) {
        this.#remainingLives++;
      }
      return this.#remainingLives;
    }
    //setzt die Anzahl der Leben zurück auf das Maximum
    ResetLives() {
      this.#remainingLives = this.#initialLives;
    }
    //überprüft, ob der Spieler keine Leben mehr hat
    IsGameOver() {
      return this.#remainingLives === 0;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/TempleArea/TempleConfig.js
  var TempleConfig = class {
    constructor(foodImages, areaImage, snakeSprite, bugSprite, mushroomSprite) {
      this.areaImage = areaImage;
      this.snakeSprite = snakeSprite;
      this.foodImages = foodImages;
      this.bugSprite = bugSprite;
      this.mushroomSprite = mushroomSprite;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/ArcticArea/ArcticConfig.js
  var ArcticConfig = class {
    // extends PlayAreaConfig > canvasSize > GridSize
    constructor(foodSealSprite, areaImage, snakeSprite, pirateSealSprite) {
      this.foodSealSprite = foodSealSprite;
      this.areaImage = areaImage;
      this.snakeSprite = snakeSprite;
      this.pirateSealSprite = pirateSealSprite;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Math/Area.js
  var Area = class {
    #startPosition;
    #areaField;
    #gridSize;
    #gridLength;
    constructor(areaField, gridSize, gridLength) {
      this.#startPosition = areaField[0];
      this.#areaField = areaField;
      this.#gridSize = gridSize;
      this.#gridLength = gridLength;
    }
    SetStartPosition(position) {
      this.#startPosition = position;
    }
    GetStartPosition() {
      return this.#startPosition;
    }
    SetAreaField(areaField) {
      this.#areaField = areaField;
    }
    GetAreaField() {
      return this.#areaField;
    }
    GetGridSize() {
      return this.#gridSize;
    }
    GetGridLength() {
      return this.#gridLength;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/controllers/PlayAreaController.js
  var PlayAreaController = class {
    constructor(gameController2, playArea) {
      this.playArea = playArea;
      this.gameController = gameController2;
    }
    Start() {
      console.log("Im aktuellen Level fehlt die Implementierung der Start Methode!");
    }
    Update() {
      console.log("Im aktuellen Level fehlt die Implementierung der Update Methode!");
    }
    GetPlayArea() {
      return this.playArea;
    }
    //---Kollsionsüberpruefungen mit Elementen auf dem Spielfeld--------------------------------------------------
    //True, wenn Element an der gleichen Position wie Snake Kopf / WICHTIG: Elemente die eine Area sind (alle außer Snake) Kollidieren über Startposition des Areas                                             
    ElementIsSamePositionAsSnake(element) {
      let head = this.playArea.GetSnake().GetBody()[0];
      return element && head.GetPosition().x === element.GetPosition().x && head.GetPosition().y == element.GetPosition().y;
    }
    //Kollisionsüberpuefung in der Mitte eines Elements / nur bei ungeraden Area Fields möglich, da sonst keine Mitte
    PortalIsSamePositionAsSnake() {
      if (this.playArea.GetPortal()) {
        let head = this.playArea.GetSnake().GetBody()[0];
        let portal = this.playArea.GetPortal();
        let areafield = portal.GetArea().GetAreaField();
        let index = Math.floor(areafield.length / 2);
        return portal && head.GetPosition().x === areafield[index].x && head.GetPosition().y === areafield[index].y;
      } else {
        return false;
      }
    }
    //Prüft ob ein Element, das eine Area umfasst, auf der gleichen Position der Schlange ist / Alle Teile der Area
    AreaElementIsSamePositionAsSnake(element) {
      let startindex = 0;
      let endindex = element.GetArea().GetAreaField().length - 1;
      return this.AreaElementIsSamePositionAsSnakeFromIndex(element, startindex, endindex);
    }
    //Prüft ob ein Element, das eine Area umfasst, auf der gleichen Position der Schlange mit Ausnahme der Startposition / Dient für die Erkennung von Schaden. 
    AreaElementIsSamePositionAsSnakeWithoutStartPosition(element) {
      let startindex = 1;
      let endindex = element.GetArea().GetAreaField().length - 1;
      return this.AreaElementIsSamePositionAsSnakeFromIndex(element, startindex, endindex);
    }
    //Prüft ob ein Element, das eine Area umfasst von einem bestimmten Startindex bis Endindex auf der gleichen Position wie die Schlange ist.
    AreaElementIsSamePositionAsSnakeFromIndex(element, startindex, endindex) {
      let head = this.playArea.GetSnake().GetBody()[0];
      let areaField = element.GetArea().GetAreaField();
      let index = startindex;
      for (index; index <= endindex; index++) {
        if (areaField[index].x == head.GetPosition().x && areaField[index].y == head.GetPosition().y) {
          return true;
        }
      }
      return false;
    }
    //---Setzen von Elementen auf das Spielfeld nach einem festgelegten Schema-----------------------------------------------------------------------------
    //Setzt ein Element auf den Rand des Spielfelds / WICHTIG: Kann nur mit beweglichen Elementen getan werden (Direction, Movement etc.) 
    SetElementOnPlayAreaEdge(element, gridLength) {
      let randEdge = Math.floor(Math.random() * 4);
      let startposition;
      let area;
      if (randEdge === 0) {
        startposition = new Position(this.GetNewValidRandomAreaStartPosition(gridLength).x, 0);
        element.SetMovement("Down");
      } else if (randEdge === 1) {
        startposition = new Position(this.GetNewValidRandomAreaStartPosition(gridLength).x, this.GetValidMaxPositionValue(gridLength));
        element.SetMovement("Up");
      } else if (randEdge === 2) {
        startposition = new Position(0, this.GetNewValidRandomAreaStartPosition(gridLength).y);
        element.SetMovement("Right");
      } else {
        startposition = new Position(this.GetValidMaxPositionValue(gridLength), this.GetNewValidRandomAreaStartPosition(gridLength).y);
        element.SetMovement("Left");
      }
      area = this.GetNewAreaField(startposition, gridLength);
      element.SetArea(area);
      element.SetPosition(area.GetStartPosition());
      this.gameController.UpdateElementStringAsDirection(element);
    }
    //---Randüberlauf und Regeln die zum Spielfeld eingehalten werden müssen---------------------------------------------------
    //Gibt die maximale Position zurück, auf dem ein Element auf das Spielfeld gesetzt werden kann. (Alle)
    GetValidMaxPositionValue(gridLength) {
      let positionValue = this.playArea.GetCanvasSize() - gridLength * this.playArea.GetGridSize();
      return positionValue;
    }
    //Prüfung ob sich die Schlange auf dem Rand des Spielfelds befindet oder darüber (Nur bei Snake)
    PositionSnakeEntersCanvasBorder(position) {
      return position.x >= this.playArea.GetCanvasSize() || position.x < 0 || position.y >= this.playArea.GetCanvasSize() || position.y < 0;
    }
    //Berechnen und Setzen der neuen Position, der Schlange bei Randüberlauf (Nur bei Snake)
    SetNewPositionSnakeEdgeOverflow(position) {
      if (position.x >= this.playArea.GetCanvasSize()) position.x = 0;
      if (position.x < 0) position.x = this.playArea.GetCanvasSize() - this.playArea.GetGridSize();
      if (position.y >= this.playArea.GetCanvasSize()) position.y = 0;
      if (position.y < 0) position.y = this.playArea.GetCanvasSize() - this.playArea.GetGridSize();
    }
    //Prüfung ob sich ein Element auf dem Spielfeldrand oder darüber befindet (Alle außer Snake)
    PositionElementEntersCanvasBorder(position, area) {
      let areaSize = this.playArea.GetCanvasSize() - area.GetGridSize();
      return position.x > areaSize || position.x < 0 || position.y > areaSize || position.y < 0;
    }
    //Berechnen und Setzen der neuen Position eines Elements bei Randüberlauf (Alle außer Snake)
    SetNewPositionElementEdgeOverflow(position, area) {
      let areaSize = this.playArea.GetCanvasSize() - area.GetGridSize();
      if (position.x > areaSize) position.x = 0;
      if (position.x < 0) position.x = areaSize;
      if (position.y > areaSize) position.y = 0;
      if (position.y < 0) position.y = areaSize;
    }
    //---Generierung von zufälligen, zulässigen Spielfeld Werten----------------------------------------------------    
    //Generierung einer zufälligen Position für eine Area, die auf dem Spielfeld gültig ist
    GetNewValidRandomAreaStartPosition(areaGridLength) {
      let areaSize = this.playArea.GetCanvasSize() - areaGridLength * this.playArea.GetGridSize();
      let x = Math.floor(Math.random() * (areaSize / this.playArea.GetGridSize())) * this.playArea.GetGridSize();
      let y = Math.floor(Math.random() * (areaSize / this.playArea.GetGridSize())) * this.playArea.GetGridSize();
      return new Position(x, y);
    }
    // Generierung einer zufälligen Bewegung auf dem Spielfeld 
    GetNewRandomMovement() {
      let movementValue = Math.floor(Math.random() * 4);
      if (movementValue === 0) {
        return "Up";
      } else if (movementValue === 1) {
        return "Down";
      } else if (movementValue === 2) {
        return "Left";
      } else {
        return "Right";
      }
    }
    //---Area Field Logik---------------------------------------------------------------------
    //Passt das Area Field zur akutellen Position eines Models an, indem es ein neuen Betreich erzeugt / WICHIG: Muss nach jeder Bewegung eines Elements mit Area ausgeführt werden !
    UpdateAreaField(model) {
      let startposition = model.GetPosition();
      let areaGridLength = model.GetArea().GetGridLength();
      let field = this.GetFieldWithGridLength(startposition, areaGridLength);
      model.GetArea().SetAreaField(field);
    }
    //Generiert und gibt ein neues Area Element zurück mit einer übergebenen Startposition und dessen Länge
    GetNewAreaField(startposition, gridLength) {
      let gridSize = gridLength * this.playArea.GetGridSize();
      let field = this.GetFieldWithGridLength(startposition, gridLength);
      let area = new Area(field, gridSize, gridLength);
      return area;
    }
    /*Generiert und gibt einen generierten Bereich, als eine Ansammlung von Positionen zurück.
    Dabei definiert sich dieser Bereich nach der Startposition über die Länge, die als Höhe und Breite des Bereichs definiert wird*/
    GetFieldWithGridLength(startposition, gridLength) {
      let maxRow = gridLength;
      let maxColumn = gridLength;
      let field = [];
      let y = startposition.y;
      let x = startposition.x;
      for (let row = 0; row < maxRow; row++) {
        for (let column = 0; column < maxColumn; column++) {
          if (column == 0) {
            field.push(new Position(x, y));
          } else {
            x += this.playArea.GetGridSize();
            field.push(new Position(x, y));
          }
        }
        x = startposition.x;
        y += this.playArea.GetGridSize();
      }
      return field;
    }
    //---Animationen auf dem Spielfeld----------------------------------------------------------------
    //Friert ein / Stoppt alle aktuell laufenden Animationen auf dem Spielfeld
    StopPlayAreaAnimations() {
      this.playArea.GetAllElements().forEach((elements) => {
        elements.forEach((element) => {
          if (element.GetAnimation())
            this.gameController.StopAnimation(element.GetAnimation());
        });
      });
    }
    //Führt fort/ Startet alle aktuell laufenden Animationen auf dem Spielfeld
    StartPlayAreaAnimations() {
      this.playArea.GetAllElements().forEach((elements) => {
        elements.forEach((element) => {
          if (element.GetAnimation())
            this.gameController.StartAnimation(element.GetAnimation());
        });
      });
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/PlayArea.js
  var PlayArea = class {
    constructor(config) {
      this.canvas = document.getElementById("gameCanvas");
      this.gridSize = 20;
      this.canvasSize = this.canvas.width;
      this.singleElements = [];
      this.portalPotions = [];
      this.portalPotionsCreateCount = 0;
      this.allElements = [];
      this.allElements.push(this.singleElements);
      this.allElements.push(this.portalPotions);
      this.config = config;
      this.filter = null;
    }
    GetFilter() {
      return this.filter;
    }
    FilterisActive() {
      if (this.filter) {
        return true;
      } else {
        return false;
      }
    }
    GetAllElements() {
      return this.allElements;
    }
    GetWeather() {
      return this.weather;
    }
    GetCanvasSize() {
      return this.canvasSize;
    }
    GetGridSize() {
      return this.gridSize;
    }
    GetCanvas() {
      return this.canvas;
    }
    GetSnake() {
      return this.snake;
    }
    GetPortal() {
      return this.portal;
    }
    GetPortalPotions() {
      return this.portalPotions;
    }
    GetPortalPotionsCreateCount() {
      return this.portalPotionsCreateCount;
    }
    GetConfig() {
      return this.config;
    }
    SetFilter(filter) {
      this.filter = filter;
    }
    GetFilter() {
      return this.filter;
    }
    SpawnSnakeOnPlayArea(snake) {
      this.snake = snake;
      this.singleElements.push(snake);
    }
    SpawnPortalOnPlayArea(portal) {
      this.portal = portal;
      this.singleElements.push(portal);
    }
    SpawnWeatherOnPlayArea(weather) {
      this.weather = weather;
      this.singleElements.push(weather);
    }
    SpawnPortalPotionOnPlayArea(potion) {
      this.portalPotions.push(potion);
      this.portalPotionsCreateCount++;
    }
    RemovePortal() {
      let type = Portal;
      this.portal = null;
      this.RemoveSingleElement(type);
    }
    RemoveRain() {
      let type = Rain;
      this.weather = null;
      this.RemoveSingleElement(type);
    }
    RemovePortalPotion(index) {
      this.portalPotions.splice(index, 1);
    }
    RemoveSingleElement(type) {
      this.singleElements.forEach((element, index) => {
        if (element instanceof type) {
          this.singleElements.splice(index, 1);
          return;
        }
      });
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/TempleArea/TempleArea.js
  var TempleArea = class extends PlayArea {
    #bugs;
    #mushrooms;
    #food;
    constructor(config) {
      super(config);
      this.#bugs = [];
      this.#mushrooms = [];
      this.#food = [];
      this.allElements.push(this.#bugs);
      this.allElements.push(this.#mushrooms);
      this.allElements.push(this.#food);
    }
    GetBugs() {
      return this.#bugs;
    }
    GetFood() {
      return this.#food;
    }
    GetMushrooms() {
      return this.#mushrooms;
    }
    ResetBugs() {
      this.#bugs = [];
    }
    ResetFood() {
      this.#food = [];
    }
    ResetMushrooms() {
      this.#mushrooms = [];
    }
    SpawnBug(bug) {
      this.#bugs.push(bug);
    }
    RemoveBug(index) {
      this.#bugs.splice(index, 1);
    }
    SpawnFood(food) {
      this.#food.push(food);
    }
    RemoveFood(index) {
      this.#food.splice(index, 1);
    }
    SpawnMushroom(mushroom) {
      this.#mushrooms.push(mushroom);
    }
    RemoveMushroom(index) {
      this.#mushrooms.splice(index, 1);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/TempleArea/Food.js
  var Food = class {
    #position;
    #area;
    #sprite;
    #foodColor;
    #animation;
    constructor(area, sprite) {
      this.#area = area;
      this.#position = area.GetStartPosition();
      this.#foodColor = "white";
      this.#sprite = sprite;
      this.ImplementsInterface();
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
    }
    GetPosition() {
      return this.#position;
    }
    GetArea() {
      return this.#area;
    }
    GetColor() {
      return this.#foodColor;
    }
    GetSprite() {
      return this.#sprite;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/TempleArea/Bug.js
  var Bug = class {
    #position;
    #area;
    #direction;
    #color;
    #movement;
    #sprite;
    #animation;
    constructor(sprite) {
      this.#color = "black";
      this.#sprite = sprite;
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
      if (Interface.ImplementsInterface(this, new Moveable())) {
        this.IsMoveable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Moveable"));
      }
    }
    SetMovement(movement) {
      this.#movement = movement;
    }
    GetMovement() {
      return this.#movement;
    }
    SetPosition(position) {
      this.#position = position;
    }
    GetPosition() {
      return this.#position;
    }
    SetArea(area) {
      this.#area = area;
    }
    GetArea() {
      return this.#area;
    }
    SetDirection(direction) {
      this.#direction = direction;
    }
    GetDirection() {
      return this.#direction;
    }
    GetColor() {
      return this.#color;
    }
    GetSprite() {
      return this.#sprite;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/TempleArea/Mushroom.js
  var Mushroom = class {
    #position;
    #area;
    #mushroomColor;
    #sprite;
    #animation;
    constructor(area, sprite) {
      this.#area = area;
      this.#position = area.GetStartPosition();
      this.#mushroomColor = "purple";
      this.#sprite = sprite;
      this.ImplementsInterface();
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
    }
    GetPosition() {
      return this.#position;
    }
    GetArea() {
      return this.#area;
    }
    GetColor() {
      return this.#mushroomColor;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
    GetSprite() {
      return this.#sprite;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/controllers/TempleAreaController.js
  var TempleAreaController = class extends PlayAreaController {
    #frameCounter;
    #bugSpeedFactor = 20;
    // Bewegungsgeschwindigkeit der Bugs
    #bugCreateFactor = 200;
    // Bug Spawn Rate
    constructor(gameController2, config) {
      super(gameController2, new TempleArea(config));
      this.#frameCounter = 0;
      this.#bugSpeedFactor = 20;
      this.#bugCreateFactor = 200;
    }
    //Wird beim Starten eines Levels ausgeführt
    Start() {
      this.gameController.DrawAreaBackground();
      this.CreateFood();
    }
    //Wird bei der Ausführung eines Intervals über GameController ausgeführt (playArea Interval)
    Update() {
      if (this.#frameCounter % this.#bugCreateFactor === 0) {
        this.CreateBug();
      }
      if (this.#frameCounter % this.#bugSpeedFactor === 0) {
        this.MoveBugs();
      }
      this.#frameCounter++;
    }
    //Erzeugt ein Stück Food an einer zufälligen Position
    CreateFood() {
      let gridLength = 1;
      let startposition = this.GetNewValidRandomAreaStartPosition(gridLength);
      let area = this.GetNewAreaField(startposition, gridLength);
      let randomvalue = Math.floor(Math.random() * 6);
      let idleSprite;
      switch (randomvalue) {
        case 0:
          idleSprite = this.playArea.GetConfig().foodImages[0];
          break;
        case 1:
          idleSprite = this.playArea.GetConfig().foodImages[1];
          break;
        case 2:
          idleSprite = this.playArea.GetConfig().foodImages[2];
          break;
        case 3:
          idleSprite = this.playArea.GetConfig().foodImages[3];
          break;
        case 4:
          idleSprite = this.playArea.GetConfig().foodImages[4];
          break;
        case 5:
          idleSprite = this.playArea.GetConfig().foodImages[5];
          break;
      }
      let food = new Food(area, idleSprite);
      let animation = this.gameController.GetNewIdleAnimation(20, food);
      food.SetAnimation(animation);
      this.playArea.SpawnFood(food);
      this.gameController.StartAnimation(animation);
    }
    //Erzeugt einen Mushroom an einer zufälligen Position
    CreateMushroom() {
      if (!this.playArea.GetSnake().HasMushroomEffect()) {
        let gridLength = 2;
        let startposition = this.GetNewValidRandomAreaStartPosition(gridLength);
        let area = this.GetNewAreaField(startposition, gridLength);
        let mushroom = new Mushroom(area, this.playArea.GetConfig().mushroomSprite);
        let animation = this.gameController.GetNewIdleAnimation(60, mushroom);
        mushroom.SetAnimation(animation);
        this.playArea.SpawnMushroom(mushroom);
        this.gameController.StartAnimation(animation);
      }
    }
    //Erzeugt einen Käfer am Rand mit zufälliger Bewegungsrichtung          
    CreateBug() {
      let bug = new Bug(this.playArea.GetConfig().bugSprite);
      this.SetElementOnPlayAreaEdge(bug, 1);
      let animation = this.gameController.GetNewMovementAnimation(1e-3, bug);
      bug.SetAnimation(animation);
      this.playArea.SpawnBug(bug);
      this.gameController.StartAnimation(animation);
    }
    //Bewegt die Käfer auf dem Spielfeld und entfernt sie am Rand             
    MoveBugs() {
      this.playArea.GetBugs().forEach((bug, index) => {
        this.gameController.ResetCanvasWithBackgroundOnArea(bug.GetArea());
        bug.GetPosition().x += bug.GetDirection().x;
        bug.GetPosition().y += bug.GetDirection().y;
        this.UpdateAreaField(bug);
        if (this.PositionElementEntersCanvasBorder(bug.GetPosition(), bug.GetArea())) {
          this.playArea.RemoveBug(index);
          this.gameController.StopAnimation(bug.GetAnimation());
        }
      });
    }
    //Prüft die Konditionen des Spielfelds mit der Schlange aus GameController
    CheckPlayAreaConditions() {
      this.SnakeEatFood();
      this.SnakeEatMushroom();
      this.SnakeEatBugs();
    }
    //---Eating Funktionen----------------------------------------------------------------------------
    //Prüft ob die Schlange eine Frucht auf dem Spielfeld isst und führt die Logik aus, falls das zutrifft
    SnakeEatFood() {
      let foodAll = this.playArea.GetFood();
      foodAll.forEach((food, index) => {
        if (this.ElementIsSamePositionAsSnake(food)) {
          this.gameController.AddScorePoints(1);
          if (this.gameController.GetScore() % 5 === 0) {
            this.gameController.CreateRainAnimation(1e4);
            this.CreateMushroom();
          }
          this.playArea.RemoveFood(index);
          this.gameController.StopAnimation(food.GetAnimation());
          if (foodAll.length === 0) {
            this.CreateFood();
          }
          this.gameController.AddNewSnakeTail();
          this.gameController.PlayEatingSound();
        }
      });
    }
    //Prüft ob die Schlange ein Pilz auf dem Spielfeld isst und führt die Logik aus, falls das zutrifft
    SnakeEatMushroom() {
      let mushroomAll = this.playArea.GetMushrooms();
      mushroomAll.forEach((mushroom, index) => {
        if (this.ElementIsSamePositionAsSnake(mushroom)) {
          this.gameController.AddScorePoints(1);
          if (this.playArea.GetSnake().HasMushroomEffect()) {
            let status = this.playArea.snake.GetStatus();
            this.gameController.ResetEffect(status.GetMushroomEffect());
          } else {
            this.gameController.ActivateMushroomEffect(1e3, 10);
          }
          this.playArea.RemoveMushroom(index);
          this.gameController.StopAnimation(mushroom.GetAnimation());
          this.gameController.PlayEatingSound();
        }
      });
    }
    //Prüft ob die Schlange einen Käfer auf dem Spielfeld isst und führt die Logik aus, falls das zutrifft
    SnakeEatBugs() {
      let bugAll = this.playArea.GetBugs();
      let status = this.playArea.snake.GetStatus();
      bugAll.forEach((bug, index) => {
        if (this.ElementIsSamePositionAsSnake(bug)) {
          if (this.playArea.GetSnake().HasMushroomEffect()) {
            this.gameController.AddScorePoints(1);
            this.gameController.ResetEffect(status.GetMushroomEffect());
          } else {
            this.gameController.AddScorePoints(-1);
            if (this.playArea.GetSnake().HasBugEffect()) {
              this.gameController.ResetEffect(status.GetBugEffect());
            }
            this.gameController.ActivateBugEffect(1e3, 10);
            this.gameController.AddNewSnakeTail();
          }
          this.playArea.RemoveBug(index);
          this.gameController.StopAnimation(bug.GetAnimation());
          this.gameController.PlayEatingSound();
        }
      });
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/ArcticArea/ArcticArea.js
  var ArcticArea = class extends PlayArea {
    #foodSeals;
    #pirateSeals;
    constructor(config) {
      super(config);
      this.#foodSeals = [];
      this.#pirateSeals = [];
      this.allElements.push(this.#foodSeals);
      this.allElements.push(this.#pirateSeals);
    }
    GetFoodSeals() {
      return this.#foodSeals;
    }
    ResetFoodSeals() {
      this.#foodSeals = [];
    }
    SpawnFoodSeal(foodSeal) {
      this.#foodSeals.push(foodSeal);
    }
    RemoveFoodSeal(index) {
      this.#foodSeals.splice(index, 1);
    }
    GetPirateSeals() {
      return this.#pirateSeals;
    }
    ResetPirateSeals() {
      this.#pirateSeals = [];
    }
    SpawnPirateSeal(pirateSeal) {
      this.#pirateSeals.push(pirateSeal);
    }
    RemovePirateSeal(index) {
      this.#pirateSeals.splice(index, 1);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/ArcticArea/FoodSeal.js
  var FoodSeal = class {
    #position;
    #area;
    #sprite;
    #foodColor;
    #animation;
    constructor(area, sprite) {
      this.#area = area;
      this.#position = area.GetStartPosition();
      this.#foodColor = "white";
      this.#sprite = sprite;
      this.ImplementsInterface();
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
    }
    GetPosition() {
      return this.#position;
    }
    GetArea() {
      return this.#area;
    }
    GetColor() {
      return this.#foodColor;
    }
    GetSprite() {
      return this.#sprite;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/PlayArea/ArcticArea/PirateSeal.js
  var PirateSeal = class {
    #position;
    #area;
    #direction;
    #movement;
    #movementCount;
    #sprite;
    #animation;
    constructor(sprite) {
      this.#sprite = sprite;
      this.#movementCount = 0;
    }
    ImplementsInterface() {
      if (Interface.ImplementsInterface(this, new Animable())) {
        this.IsAnimable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Animable"));
      }
      if (Interface.ImplementsInterface(this, new Moveable())) {
        this.IsMoveable = true;
      } else {
        console.log(new Error("Die Klasse implementiert nicht alle Interfaces / Klasse: " + this.constructor.name + "Interface: Moveable"));
      }
    }
    SetMovementCount(movementCount) {
      this.#movementCount = movementCount;
    }
    GetMovementCount() {
      return this.#movementCount;
    }
    SetMovement(movement) {
      this.#movement = movement;
    }
    GetMovement() {
      return this.#movement;
    }
    SetArea(area) {
      this.#area = area;
    }
    GetArea() {
      return this.#area;
    }
    SetPosition(position) {
      this.#position = position;
      this.#area.SetStartPosition(position);
    }
    GetPosition() {
      return this.#position;
    }
    SetDirection(direction) {
      this.#direction = direction;
    }
    GetDirection() {
      return this.#direction;
    }
    GetSprite() {
      return this.#sprite;
    }
    SetAnimation(animation) {
      this.#animation = animation;
    }
    GetAnimation() {
      return this.#animation;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/controllers/ArcticAreaController.js
  var ArcticAreaController = class extends PlayAreaController {
    #frameCounter;
    #pirateSealSpeedFactor;
    #pirateSealCreateFactor;
    constructor(gameController2, config) {
      super(gameController2, new ArcticArea(config));
      this.#frameCounter = 0;
      this.#pirateSealSpeedFactor = 20;
      this.#pirateSealCreateFactor = 200;
    }
    //Wird beim Starten eines Levels ausgeführt
    Start() {
      this.gameController.DrawAreaBackground();
      this.CreateFoodSeal();
    }
    //Wird bei der Ausführung eines Intervals über GameController ausgeführt (playArea Interval)
    Update() {
      if (this.#frameCounter % this.#pirateSealCreateFactor === 0) {
        this.CreatePirateSeal();
      }
      if (this.#frameCounter % this.#pirateSealSpeedFactor === 0) {
        this.MovePirateSeal();
      }
      this.#frameCounter++;
    }
    //Erzeugt ein Stück FoodSeal an einer zufälligen Position
    CreateFoodSeal() {
      let gridLength = 2;
      let startposition = this.GetNewValidRandomAreaStartPosition(gridLength);
      let area = this.GetNewAreaField(startposition, gridLength);
      let foodSeal = new FoodSeal(area, this.playArea.GetConfig().foodSealSprite);
      let animation = this.gameController.GetNewIdleAnimation(20, foodSeal);
      foodSeal.SetAnimation(animation);
      this.playArea.SpawnFoodSeal(foodSeal);
      this.gameController.StartAnimation(animation);
    }
    //Erzeugt einen PirateSeal am Rand mit zufälliger Bewegungsrichtung          
    CreatePirateSeal() {
      let pirateSeal = new PirateSeal(this.playArea.GetConfig().pirateSealSprite);
      this.SetElementOnPlayAreaEdge(pirateSeal, 2);
      let animation = this.gameController.GetNewMovementAnimation(50, pirateSeal);
      pirateSeal.SetAnimation(animation);
      this.playArea.SpawnPirateSeal(pirateSeal);
      this.gameController.StartAnimation(animation);
    }
    //Bewegt die PirateSeals über das Spielfeld           
    MovePirateSeal() {
      this.playArea.GetPirateSeals().forEach((seal, index) => {
        this.gameController.ResetCanvasWithBackgroundOnArea(seal.GetArea());
        let movementCount = seal.GetMovementCount();
        if (movementCount == 2) {
          let movement = this.GetNewRandomMovement();
          seal.SetMovement(movement);
          this.gameController.UpdateElementStringAsDirection(seal);
          seal.SetMovementCount(0);
        } else {
          seal.SetMovementCount(++movementCount);
        }
        let x = seal.GetPosition().x + seal.GetDirection().x;
        let y = seal.GetPosition().y + seal.GetDirection().y;
        let position = new Position(x, y);
        if (this.PositionElementEntersCanvasBorder(position, seal.GetArea())) {
          this.SetNewPositionElementEdgeOverflow(position, seal.GetArea());
        }
        seal.SetPosition(position);
        this.UpdateAreaField(seal);
      });
    }
    //Prüft die Konditionen des Spielfelds mit der Schlange aus GameController
    CheckPlayAreaConditions() {
      this.SnakeEatFoodSeal();
      this.SnakeEatPirateSeal();
      this.SnakeGetDamageFromPirateSeals();
    }
    //---Eating Funktionen----------------------------------------------------------------------------
    //Prüft ob die Schlange ein FoodSeal auf dem Spielfeld isst und führt die Logik aus, falls das zutrifft
    SnakeEatFoodSeal() {
      let foodAll = this.playArea.GetFoodSeals();
      foodAll.forEach((food, index) => {
        if (this.AreaElementIsSamePositionAsSnake(food)) {
          this.gameController.AddScorePoints(1);
          this.playArea.RemoveFoodSeal(index);
          this.gameController.StopAnimation(food.GetAnimation());
          if (foodAll.length === 0) {
            this.CreateFoodSeal();
          }
          this.gameController.AddNewSnakeTail();
          this.gameController.PlayEatingSound();
        }
      });
    }
    //Prüft ob die Schlange ein PirateSeal auf dem Spielfeld isst und führt die Logik aus, falls das zutrifft
    SnakeEatPirateSeal() {
      let pirates = this.playArea.GetPirateSeals();
      pirates.forEach((pirate, index) => {
        if (this.ElementIsSamePositionAsSnake(pirate)) {
          this.gameController.AddScorePoints(3);
          this.playArea.RemovePirateSeal(index);
          this.gameController.StopAnimation(pirate.GetAnimation());
          this.gameController.AddNewSnakeTail();
          this.gameController.PlayEatingSound();
        }
      });
    }
    //Prüft ob die Schlange sich im Kollisionsbereich (Schadensbereich des PirateSeals) aufhält, und führt die Logik aus, falls das zutrifft.
    SnakeGetDamageFromPirateSeals() {
      let pirates = this.playArea.GetPirateSeals();
      pirates.forEach((pirate, index) => {
        let areaField = pirate.GetArea().GetAreaField();
        let endIndex = areaField.length - 1;
        if (endIndex > 0) {
          if (this.AreaElementIsSamePositionAsSnakeFromIndex(pirate, 1, endIndex)) {
            if (!this.playArea.GetSnake().HasDamageCooldownEffect()) {
              this.gameController.ActivateDamageCooldownEffect(100, 3);
              this.gameController.AddSnakeDamage(10);
            }
          }
        }
      });
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Animation/PickUpAnimation.js
  var PickUpAnimation = class {
    #interval;
    #speed;
    #model;
    constructor(speed, model) {
      this.#speed = speed;
      this.#model = model;
    }
    GetSpeed() {
      return this.#speed;
    }
    SetInterval(interval) {
      this.#interval = interval;
    }
    GetInterval() {
      return this.#interval;
    }
    GetModel() {
      return this.#model;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Animation/IdleAnimation.js
  var IdleAnimation = class {
    #interval;
    #speed;
    #model;
    #clippingX;
    #clippingY;
    #actualRow;
    #actualColumn;
    constructor(speed, model) {
      this.#speed = speed;
      this.#model = model;
      this.#clippingX = 0;
      this.#clippingY = 0;
      this.#actualRow = 0;
      this.#actualColumn = 0;
    }
    GetSpeed() {
      return this.#speed;
    }
    SetInterval(interval) {
      this.#interval = interval;
    }
    GetInterval() {
      return this.#interval;
    }
    GetModel() {
      return this.#model;
    }
    SetClippingX(clippingX) {
      this.#clippingX = clippingX;
    }
    GetClippingX() {
      return this.#clippingX;
    }
    SetClippingY(clippingY) {
      this.#clippingY = clippingY;
    }
    GetClippingY() {
      return this.#clippingY;
    }
    SetActualRow(row) {
      this.#actualRow = row;
    }
    GetActualRow() {
      return this.#actualRow;
    }
    SetActualColumn(column) {
      this.#actualColumn = column;
    }
    GetActualColumn() {
      return this.#actualColumn;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Animation/DrawAnimation.js
  var DrawAnimation = class {
    #interval;
    #speed;
    #model;
    #frame;
    constructor(speed, model) {
      this.#speed = speed;
      this.#model = model;
      this.#frame = 0;
    }
    GetSpeed() {
      return this.#speed;
    }
    SetInterval(interval) {
      this.#interval = interval;
    }
    GetInterval() {
      return this.#interval;
    }
    GetModel() {
      return this.#model;
    }
    SetFrame(frame) {
      this.#frame = frame;
    }
    GetFrame() {
      return this.#frame;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Animation/TransitionAnimation.js
  var TransitionAnimation = class {
    #isReversed;
    #actualAreaConfig;
    #nextAreaConfig;
    #portalAnimation;
    #snakeAnimation;
    #transitionImage;
    #speed;
    #clippingLength;
    #slowingUp;
    #phase;
    #frame;
    #interval;
    constructor(isReversed, actualAreaConfig, nextAreaConfig, portalAnimation, snakeAnimation, transitionImage, speed, slowingUp) {
      this.#isReversed = isReversed;
      this.#actualAreaConfig = actualAreaConfig;
      this.#nextAreaConfig = nextAreaConfig;
      this.#portalAnimation = portalAnimation;
      this.#snakeAnimation = snakeAnimation;
      this.#transitionImage = transitionImage;
      if (slowingUp <= 0) {
        this.#slowingUp = 1;
      } else {
        this.#slowingUp = slowingUp;
      }
      this.#speed = speed;
      this.#phase = 0;
      this.#frame = 0;
    }
    GetReverse() {
      return this.#isReversed;
    }
    SetFrame(frame) {
      this.#frame = frame;
    }
    GetFrame() {
      return this.#frame;
    }
    SetPhase(phase) {
      this.#phase = phase;
    }
    GetPhase() {
      return this.#phase;
    }
    SetSlowingUp(slowingUp) {
      this.#slowingUp = slowingUp;
    }
    GetSlowingUp() {
      return this.#slowingUp;
    }
    SetClippingLength(clippingLength) {
      this.#clippingLength = clippingLength;
    }
    GetClippingLength() {
      return this.#clippingLength;
    }
    GetTransitionImage() {
      return this.#transitionImage;
    }
    GetActualAreaConfig() {
      return this.#actualAreaConfig;
    }
    GetNextAreaConfig() {
      return this.#nextAreaConfig;
    }
    GetPortalAnimation() {
      return this.#portalAnimation;
    }
    GetSnakeAnimation() {
      return this.#snakeAnimation;
    }
    GetSpeed() {
      return this.#speed;
    }
    SetInterval(interval) {
      this.#interval = interval;
    }
    GetInterval() {
      return this.#interval;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Animation/MovementAnimation.js
  var MovementAnimation = class {
    #interval;
    #speed;
    #model;
    #clippingX;
    #clippingY;
    #actualRow;
    #actualColumn;
    constructor(speed, model) {
      this.#speed = speed;
      this.#model = model;
      this.#clippingX = 0;
      this.#clippingY = 0;
      this.#actualRow = 0;
      this.#actualColumn = 0;
    }
    GetSpeed() {
      return this.#speed;
    }
    SetInterval(interval) {
      this.#interval = interval;
    }
    GetInterval() {
      return this.#interval;
    }
    GetModel() {
      return this.#model;
    }
    SetClippingX(clippingX) {
      this.#clippingX = clippingX;
    }
    GetClippingX() {
      return this.#clippingX;
    }
    SetClippingY(clippingY) {
      this.#clippingY = clippingY;
    }
    GetClippingY() {
      return this.#clippingY;
    }
    SetActualRow(row) {
      this.#actualRow = row;
    }
    GetActualRow() {
      return this.#actualRow;
    }
    SetActualColumn(column) {
      this.#actualColumn = column;
    }
    GetActualColumn() {
      return this.#actualColumn;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/controllers/AnimationController.js
  var AnimationController = class {
    #canvasSize;
    #gridSize;
    constructor(gameController2) {
      this.gameController = gameController2;
    }
    //Setzen des Spielfeldes für den Zugriff auf canvasSize und gridSize
    SetNewPlayArea(playArea) {
      this.playArea = playArea;
      this.#canvasSize = playArea.GetCanvasSize();
      this.#gridSize = playArea.GetGridSize();
    }
    //---Animations Logik----------------------------------------------------------------    
    GetNewTransitionAnimation(isReversed, actualAreaConfig, nextAreaConfig, portalAnimation, snakeAnimation, transitionImage, speed, slowingUp) {
      return new TransitionAnimation(isReversed, actualAreaConfig, nextAreaConfig, portalAnimation, snakeAnimation, transitionImage, speed, slowingUp);
    }
    GetNewDrawAnimation(speed, model) {
      return new DrawAnimation(speed, model);
    }
    GetNewIdleAnimation(speed, model) {
      return new IdleAnimation(speed, model);
    }
    GetNewMovementAnimation(speed, model) {
      return new MovementAnimation(speed, model);
    }
    GetNewPickUpAnimation(speed, model) {
      return new PickUpAnimation(speed, model);
    }
    //Wird aufgerufen um eine Animation zu starten. Parameter ist die zu startende Animation
    StartAnimation(animation) {
      if (animation instanceof IdleAnimation) {
        let interval = setInterval(this.DrawIdleClippingImage.bind(this), animation.GetSpeed(), animation);
        animation.SetInterval(interval);
      }
      if (animation instanceof MovementAnimation) {
        let interval = setInterval(this.DrawMovementClippingImage.bind(this), animation.GetSpeed(), animation);
        animation.SetInterval(interval);
      }
      if (animation instanceof PickUpAnimation) {
        let interval = setInterval(this.DrawPickUpClippingImage.bind(this), animation.GetSpeed(), animation);
        animation.SetInterval(interval);
      }
      if (animation instanceof DrawAnimation) {
        this.gameController.DrawColorFilterOnPlayArea(animation.GetModel().GetFilterColor());
        let interval = setInterval(this.DrawRainFrame.bind(this), animation.GetSpeed(), animation);
        animation.SetInterval(interval);
      }
      if (animation instanceof TransitionAnimation) {
        let interval = setInterval(this.DrawPlayAreaTransitionFrame.bind(this), animation.GetSpeed(), animation);
        animation.SetInterval(interval);
      }
    }
    //Wird aufgerufen um eine Animation zu beenden. Parameter ist die Animation, die beendet werden soll
    StopAnimation(animation) {
      let interval = animation.GetInterval();
      clearInterval(interval);
      if (animation instanceof IdleAnimation || animation instanceof MovementAnimation) {
        if (animation.GetModel().isFullRemoveable) {
          this.gameController.ResetCanvasWithBackgroundOnArea(animation.GetModel().GetArea());
        }
      }
      if (animation instanceof PickUpAnimation) {
        this.gameController.ResetCanvasWithBackground();
      }
      if (animation instanceof DrawAnimation) {
        this.playArea.SetFilter(null);
        this.playArea.RemoveRain();
        this.gameController.ResetCanvasWithBackground();
      }
      if (animation instanceof TransitionAnimation) {
        if (!animation.GetReverse()) {
          this.gameController.SwitchPlayArea(animation);
        } else {
          this.gameController.StartNewPlayArea();
        }
      }
    }
    //Führt die Logik eines Frames aus, der den Zustand eines Elements (unbeweglich) über Clipping auf dem Canvas definieren soll.
    DrawIdleClippingImage(animation) {
      let model = animation.GetModel();
      let clippingX = animation.GetClippingX();
      let clippingY = animation.GetClippingY();
      let row = animation.GetActualRow();
      let column = animation.GetActualColumn();
      let maxrow = model.GetSprite().GetMaxRow();
      let maxcolumn = model.GetSprite().GetMaxColumn();
      if (row < maxrow) {
        if (column < maxcolumn) {
          this.gameController.DrawIdleClippingImageOnArea(model, clippingX, clippingY);
          clippingX += model.GetSprite().GetImageGap();
          animation.SetClippingX(clippingX);
          animation.SetActualColumn(++column);
        } else {
          animation.SetActualColumn(column = 0);
          animation.SetClippingX(clippingX = 0);
          clippingY += model.GetSprite().GetImageGap();
          animation.SetClippingY(clippingY);
          animation.SetActualRow(++row);
        }
      }
      if (row + 1 == maxrow && column == maxcolumn) {
        animation.SetActualRow(0);
        animation.SetActualColumn(0);
        animation.SetClippingX(0);
        animation.SetClippingY(0);
      }
    }
    //Führt die Logik eines Frames aus, der den Zustand eines Elements (beweglich) über Clipping auf dem Canvas definieren soll.
    DrawMovementClippingImage(animation) {
      let model = animation.GetModel();
      let clippingX = animation.GetClippingX();
      let clippingY = animation.GetClippingY();
      let column = animation.GetActualColumn();
      let maxcolumn = model.GetSprite().GetMaxColumn();
      if (column < maxcolumn) {
        if (model.GetMovement() == "Right") {
          animation.SetActualRow(1);
          animation.SetClippingY(model.GetSprite().GetImageGap());
        }
        if (model.GetMovement() == "Left") {
          animation.SetActualRow(0);
          animation.SetClippingY(0);
        }
        this.gameController.DrawIdleClippingImageOnArea(model, clippingX, clippingY);
        animation.SetActualColumn(++column);
        clippingX += model.GetSprite().GetImageGap();
        animation.SetClippingX(clippingX);
      } else {
        animation.SetActualColumn(0);
        animation.SetClippingX(0);
      }
    }
    //Führt die Logik eines Frames aus, der den Zustand der Schlange oder ein ähnliches Element über Clipping auf dem Canvas definieren soll.
    DrawPickUpClippingImage(animation) {
      let snake = animation.GetModel();
      let body = snake.GetBody();
      if (!this.gameController.IsSwitchPlayArea()) {
        this.gameController.ResetCanvasWithBackgroundOnPosition(snake.GetLastTail().GetPosition());
      }
      for (let index = 1; index < body.length - 1; index++) {
        let movement2 = body[index].GetMovement();
        switch (movement2) {
          case "Left":
            this.gameController.DrawPickUpClippingImage(snake, body[index], 0, 150);
            break;
          case "Right":
            this.gameController.DrawPickUpClippingImage(snake, body[index], 0, 150);
            break;
          case "Up":
            this.gameController.DrawPickUpClippingImage(snake, body[index], 150, 150);
            break;
          case "Down":
            this.gameController.DrawPickUpClippingImage(snake, body[index], 150, 150);
            break;
          case "RightUp":
            this.gameController.DrawPickUpClippingImage(snake, body[index], 0, 300);
            break;
          case "LeftUp":
            this.gameController.DrawPickUpClippingImage(snake, body[index], 300, 150);
            break;
          case "RightDown":
            this.gameController.DrawPickUpClippingImage(snake, body[index], 150, 300);
            break;
          case "LeftDown":
            this.gameController.DrawPickUpClippingImage(snake, body[index], 450, 150);
            break;
        }
      }
      let movement = body[0].GetMovement();
      switch (movement) {
        case "Left":
          this.gameController.DrawPickUpClippingImage(snake, body[0], 150, 0);
          break;
        case "Right":
          this.gameController.DrawPickUpClippingImage(snake, body[0], 450, 0);
          break;
        case "Up":
          this.gameController.DrawPickUpClippingImage(snake, body[0], 300, 0);
          break;
        case "Down":
          this.gameController.DrawPickUpClippingImage(snake, body[0], 0, 0);
          break;
      }
      if (!this.gameController.IsSwitchPlayArea()) {
        movement = body[body.length - 1].GetMovement();
        switch (movement) {
          case "Right":
            this.gameController.DrawPickUpClippingImage(snake, body[body.length - 1], 300, 300);
            break;
          case "Left":
            this.gameController.DrawPickUpClippingImage(snake, body[body.length - 1], 0, 450);
            break;
          case "Down":
            this.gameController.DrawPickUpClippingImage(snake, body[body.length - 1], 450, 300);
            break;
          case "Up":
            this.gameController.DrawPickUpClippingImage(snake, body[body.length - 1], 150, 450);
            break;
        }
      }
    }
    //Führt die Logik eines Frames aus, der den Zustand des Wetter Effekts über das Zeichnen auf dem Canvas definieren soll.
    DrawRainFrame(animation) {
      let raindrops = animation.GetModel().GetRaindrops();
      if (animation.GetFrame() == 10) {
        this.gameController.ResetCanvasWithBackground();
        animation.SetFrame(0);
      }
      raindrops.forEach((drop) => {
        this.gameController.DrawRainDrop(drop);
      });
      this.gameController.UpdateRaindrops(animation);
      let frame = animation.GetFrame();
      animation.SetFrame(++frame);
    }
    //Führt die Logik eines Frames aus, der den Zustand der Level Wechsel Animation auf dem Canvas definieren soll.
    DrawPlayAreaTransitionFrame(animation) {
      let phase = animation.GetPhase();
      let frame = animation.GetFrame();
      let maxPhase = this.#canvasSize / this.#gridSize;
      if (phase == maxPhase) {
        this.StopAnimation(animation);
      } else {
        if (phase == 0) {
          this.TransitionAnimationSetClippingLength(animation);
        }
        this.gameController.ResetCanvas();
        if (!animation.GetReverse()) {
          this.gameController.DrawImageWithCanvasSize(animation.GetActualAreaConfig());
          this.DrawIdleClippingImage(animation.GetPortalAnimation());
          this.DrawPickUpClippingImage(animation.GetSnakeAnimation());
          this.gameController.DrawTransitionClippingImage(animation);
          let clippingLength = this.#gridSize + animation.GetClippingLength();
          animation.SetClippingLength(clippingLength);
        } else {
          this.gameController.DrawImageWithCanvasSize(animation.GetNextAreaConfig());
          this.DrawIdleClippingImage(animation.GetPortalAnimation());
          this.gameController.DrawTransitionClippingImage(animation);
          let clippingLength = animation.GetClippingLength() - this.#gridSize;
          animation.SetClippingLength(clippingLength);
        }
        frame++;
        animation.SetFrame(frame);
        if (frame % animation.GetSlowingUp() == 0) {
          phase++;
          animation.SetPhase(phase);
        }
      }
    }
    //Setzt die Länge des Clippings in die Animation je nach Animationsart / Reversed / NotReversed
    TransitionAnimationSetClippingLength(animation) {
      if (!animation.GetReverse()) {
        animation.SetClippingLength(this.#gridSize);
      } else {
        animation.SetClippingLength(this.#canvasSize);
      }
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Effects/Effect.js
  var Effect = class {
    constructor(speed, stopframe) {
      this.speed = speed;
      this.stopFrame = stopframe;
      this.frameCount = 0;
    }
    IsActive() {
      return this.active;
    }
    SetActive(active) {
      this.active = active;
    }
    SetInterval(interval) {
      this.interval = interval;
    }
    GetInterval() {
      return this.interval;
    }
    SetSpeed(speed) {
      this.speed = speed;
    }
    GetSpeed() {
      return this.speed;
    }
    SetFrameCount(frameCount) {
      this.frameCount = frameCount;
    }
    GetFrameCount() {
      return this.frameCount;
    }
    SetStopFrame(stopFrame) {
      this.stopFrame = stopFrame;
    }
    GetStopFrame() {
      return this.stopFrame;
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Effects/DamageCooldownEffect.js
  var DamageCooldownEffect = class extends Effect {
    constructor(speed, stopframe) {
      super(speed, stopframe);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Effects/BugEffect.js
  var BugEffect = class extends Effect {
    constructor(speed, stopframe) {
      super(speed, stopframe);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/models/Effects/MushroomEffect.js
  var MushroomEffect = class extends Effect {
    constructor(speed, stopframe) {
      super(speed, stopframe);
    }
  };

  // ../../../mnt/user-data/outputs/website/snake/controllers/GameController.js
  var GameController = class {
    #canvasSize;
    #gridSize;
    #frameCounter;
    #score;
    #audioController;
    #gameInterval;
    #gameIsActive;
    #viewInterval;
    #playAreaInterval;
    #lives;
    #portalPotionsDisplay;
    #portalPotionCreateFactor;
    #lastPlayArea;
    #oldSnakeBodyPartsAmount;
    #switchPlayArea;
    #effects;
    constructor() {
      let that = this;
      document.addEventListener("DOMContentLoaded", that.Initialisation.bind(that));
    }
    Initialisation() {
      this.#audioController = new AudioController(this);
      this.gameView = new GameView(this);
      this.animationController = new AnimationController(this);
      this.#audioController.SetBackgroundMusicVolume(25);
      this.snake, this.fullCentipedeEndPosition, this.centipede = [], this.playArea, this.playAreaController;
      this.centipedeCreateFactor = 450;
      this.centipedeDespawnFactor = 300;
      this.centipedeSpeedFactor = 2;
      this.#frameCounter = 0;
      this.#portalPotionCreateFactor = 50;
      this.speed = 100;
      this.gameSpeed = 100;
      this.viewSpeed = 100;
      this.playAreaSpeed = 100;
      this.#lives = new Lives(this.#lives);
      this.#portalPotionsDisplay = [];
      this.#effects = [];
      this.portalSprite = new IdleSprite(this.CreateNewImage("images/PlayArea/PortalSprite.png"), 150, 3, 3);
      this.portalPotionsSprite = new IdleSprite(this.CreateNewImage("images/PlayArea/PortalPotionSprite.png"), 150, 2, 5);
      this.transitionImage = this.CreateNewImage("images/overlays/BlackScreen.jpg");
      let snakeFoodImages = [
        new IdleSprite(this.CreateNewImage("images/TempleArea/Food/FoodAppleSprite.png"), 150, 4, 4),
        new IdleSprite(this.CreateNewImage("images/TempleArea/Food/FoodBananaSprite.png"), 150, 4, 4),
        new IdleSprite(this.CreateNewImage("images/TempleArea/Food/FoodCherrySprite.png"), 150, 4, 4),
        new IdleSprite(this.CreateNewImage("images/TempleArea/Food/FoodMangoSprite.png"), 150, 4, 4),
        new IdleSprite(this.CreateNewImage("images/TempleArea/Food/FoodOrangeSprite.png"), 150, 4, 4),
        new IdleSprite(this.CreateNewImage("images/TempleArea/Food/FoodWatermelonSprite.png"), 150, 4, 4)
      ];
      this.templeConfig = new TempleConfig(
        snakeFoodImages,
        this.CreateNewImage("images/background/TempleBackground600.png"),
        new PickUpSprite(this.CreateNewImage("images/snake/SnakeBodySprite.png"), 150, 4, 4),
        new MovementSprite(this.CreateNewImage("images/TempleArea/Creatures/Bug.png"), 150, 2, 16),
        new IdleSprite(this.CreateNewImage("images/TempleArea/SpecialFood/PilzPixelNewSprite.png"), 150, 5, 4)
      );
      this.arcticConfig = new ArcticConfig(
        new IdleSprite(this.CreateNewImage("images/ArcticArea/Food/FoodSealSprite.png"), 150, 3, 5),
        // Bestehend aus Bild Datei, Bildabstände, Zeilen, Spalten
        this.CreateNewImage("images/background/ArcticBackground600.png"),
        new PickUpSprite(this.CreateNewImage("images/snake/SnakeBodySprite.png"), 150, 4, 4),
        new MovementSprite(this.CreateNewImage("images/ArcticArea/Creatures/PirateSealSprite.png"), 150, 2, 15)
      );
    }
    //--Getter und Setter---------------------------------------------------------------------------------------
    GetAudioController() {
      return this.#audioController;
    }
    GetScore() {
      return this.#score;
    }
    IsSwitchPlayArea() {
      return this.#switchPlayArea;
    }
    GetPlayArea() {
      return this.playArea;
    }
    GetCanvasSize() {
      return this.#canvasSize;
    }
    GetGridSize() {
      return this.#gridSize;
    }
    //-----------------------------------------------------------------------------------------------------------
    //Fügt dem Score eine Anzahl Spielpunkte hinzu
    AddScorePoints(value) {
      this.#score += value;
    }
    //Fügt der Schlange eine Anzahl Schaden hinzu
    AddSnakeDamage(damage) {
      let status = this.playArea.GetSnake().GetStatus();
      let health = status.GetHealth();
      health = health - damage;
      if (health <= 0) {
        status.SetHealth(100);
        this.LoseLife();
        if (this.#lives.IsGameOver()) {
          this.ResetGame();
        }
      } else {
        status.SetHealth(health);
      }
    }
    //Erzeugen eines neuen HTML Bild Elements
    CreateNewImage(source) {
      let img = new Image();
      img.src = source;
      return img;
    }
    //Erzeugen eines neuen HTML Bild Elements Doom Lvl2
    CreateNewImageDoomLVL2(source, alt) {
      const image = document.createElement("img");
      image.src = source;
      image.alt = alt;
      return image;
    }
    //Setzt den Score zurück
    ResetScore() {
      this.#score = 0;
    }
    ResetLives() {
      this.#lives.ResetLives();
      this.gameView.UpdateLivesDisplay(this.#lives);
    }
    LoseLife() {
      this.#lives.LoseLife();
      this.gameView.UpdateLivesDisplay(this.#lives);
    }
    //---Schnittstelle für das Ausführen von Methoden an die View
    UpdateVolumeLabel(activeMusic) {
      this.gameView.UpdateVolumeLabel(activeMusic);
    }
    UpdateMuteUnmuteLabel(activeMusic) {
      this.gameView.UpdateMuteUnmuteLabel(activeMusic);
    }
    ResetCanvasWithBackgroundOnPosition(position) {
      this.gameView.ResetCanvasWithBackgroundOnPosition(position);
    }
    ResetCanvasWithBackground() {
      this.gameView.ResetCanvasWithBackground();
    }
    ResetCanvasWithBackgroundOnArea(area) {
      this.gameView.ResetCanvasWithBackgroundOnArea(area);
    }
    ResetCanvas() {
      this.gameView.ResetCanvas();
    }
    DrawImageWithCanvasSize(config) {
      this.gameView.DrawImageWithCanvasSize(config);
    }
    DrawTransitionClippingImage(animation) {
      this.gameView.DrawTransitionClippingImage(animation);
    }
    DrawAreaBackground() {
      this.gameView.DrawAreaBackground();
    }
    DrawIdleClippingImageOnArea(model, clippingX, clippingY) {
      this.gameView.DrawIdleClippingImageOnArea(model, clippingX, clippingY);
    }
    DrawPickUpClippingImage(model, part, clippingX, clippingY) {
      this.gameView.DrawPickUpClippingImage(model, part, clippingX, clippingY);
    }
    DrawRainDrop(drop) {
      this.gameView.DrawRainDrop(drop);
    }
    //--- Schnittstelle zur Animations Logik----------------------------------------------------------------
    GetNewTransitionAnimation(isReversed, actualAreaConfig, nextAreaConfig, portalAnimation, snakeAnimation, transitionImage, speed, slowingUp) {
      return this.animationController.GetNewTransitionAnimation(isReversed, actualAreaConfig, nextAreaConfig, portalAnimation, snakeAnimation, transitionImage, speed, slowingUp);
    }
    GetNewDrawAnimation(speed, model) {
      return this.animationController.GetNewDrawAnimation(speed, model);
    }
    GetNewIdleAnimation(speed, model) {
      return this.animationController.GetNewIdleAnimation(speed, model);
    }
    GetNewMovementAnimation(speed, model) {
      return this.animationController.GetNewMovementAnimation(speed, model);
    }
    GetNewPickUpAnimation(speed, model) {
      return this.animationController.GetNewPickUpAnimation(speed, model);
    }
    StartAnimation(animation) {
      this.animationController.StartAnimation(animation);
    }
    StopAnimation(animation) {
      this.animationController.StopAnimation(animation);
    }
    ResetAnimations() {
      this.playAreaController.StopPlayAreaAnimations();
      this.playAreaController.StartPlayAreaAnimations();
    }
    //--- Schnittstelle zum Audio---------------------------------------------------------------------------- 
    PlayEatingSound() {
      this.#audioController.PlayEatingSound();
    }
    //---Input Logik---------------------------------------------------------------------------    
    /*Verarbeitet den Input (left,right,up,down) und aktualisiert danach die Bewegung der Schlange*/
    SetSnakeDirectionFromInput(event) {
      if (this.snake) {
        const keyPressed = event.keyCode;
        let direction;
        if (keyPressed === 37 && this.snake.GetDirection().x === 0) {
          direction = new Direction(-this.#gridSize, 0);
        } else if (keyPressed === 38 && this.snake.GetDirection().y === 0) {
          direction = new Direction(0, -this.#gridSize);
        } else if (keyPressed === 39 && this.snake.GetDirection().x === 0) {
          direction = new Direction(this.#gridSize, 0);
        } else if (keyPressed === 40 && this.snake.GetDirection().y === 0) {
          direction = new Direction(0, this.#gridSize);
        }
        if (!direction) return;
        if (!direction.EqualsDirection(this.snake.GetDirection())) {
          this.snake.SetSwitchingDirection(true);
        }
        this.snake.SetDirection(direction);
        this.UpdateElementDirectionAsString(this.snake);
        this.UpdateElementSwitchedDirection(this.snake);
      }
    }
    //---Logik zum Laden von Spielinhalten------------------------
    // Zeigt das Hauptmenü und versteckt das Spiel + friert das Spiel ein
    SwitchGameToMenu() {
      this.FreezeGame();
      this.gameView.SwitchGameToMenu();
    }
    //---Main Spiel Logik---------------------------------------------
    // Wird aufgerufen beim Klick "Start" und startet das Spiel oder führt das Spiel fort
    StartGame() {
      this.gameView.SwitchMenuToGame();
      if (!this.#gameIsActive) {
        this.Start();
        this.#gameIsActive = true;
      } else {
        this.ContinueGame();
      }
    }
    Start() {
      this.fullCentipedeEndPosition = [];
      this.ResetLives();
      this.ResetScore();
      this.ResetPortalPotionsDisplay();
      this.LoadPlayArea(this.templeConfig);
      this.CreateCentipedeEndPosition();
      this.CreateSnake();
      this.#gameInterval = setInterval(this.UpdateGame.bind(this), this.gameSpeed);
      this.StartPlayArea();
      this.#viewInterval = setInterval(this.UpdateView.bind(this), this.viewSpeed);
    }
    /*Wird über ein Interval aufgerufen (this.#gameInterval) und definiert das Update des Spiels
    Hier werden alle universellen Elemente des Spiels betrachtet (Levelunabhängig)*/
    UpdateGame() {
      this.MoveSnake();
      if (this.#frameCounter % this.#portalPotionCreateFactor === 0 && this.playArea.GetPortalPotionsCreateCount() < 3) {
        this.CreatePortalPotion();
      }
      this.CheckGameConditions();
      this.#frameCounter++;
    }
    /*Wird über ein Intervall aufgerufen (this.#viewInterval) und defniert das Update der View
    Hier werden alle universellen Darstellungen ausgeführt (Levelunabhängig)*/
    UpdateView() {
      this.gameView.DrawScore(this.#score);
      this.gameView.DrawSnakeHealth(this.snake);
      this.gameView.UpdateLivesDisplay(this.#lives);
      this.gameView.UpdatePortalPotionsDisplay(this.#portalPotionsDisplay);
    }
    // Zurücksetzen des Spiels (Hard Reset)
    ResetGame() {
      this.StopAllCurrentEffects();
      clearInterval(this.#gameInterval);
      clearInterval(this.#viewInterval);
      this.FreezePlayArea();
      this.Start();
    }
    //Zurücksetzen der Schlange (Soft Reset)
    SoftReset() {
      this.StopAllCurrentEffects();
      this.ResetSnakePosition();
      this.gameView.ResetCanvasWithBackground();
    }
    //Ladet ein Level nach einer übergebenen Konfiguaration
    LoadPlayArea(config) {
      if (config instanceof TempleConfig) {
        this.SetNewPlayArea(new TempleAreaController(this, this.templeConfig));
      }
      if (config instanceof ArcticConfig) {
        this.SetNewPlayArea(new ArcticAreaController(this, this.arcticConfig));
      }
    }
    //Startet ein Level, das zuvor geladen wurde
    StartPlayArea() {
      this.playAreaController.Start();
      this.#playAreaInterval = setInterval(this.playAreaController.Update.bind(this.playAreaController), this.playAreaSpeed);
    }
    //Friert das aktuelle Level ein
    FreezePlayArea() {
      clearInterval(this.#playAreaInterval);
      this.playAreaController.StopPlayAreaAnimations();
    }
    //Führt das Level fort, das zuvor eingefroren wurde
    ContinuePlayArea() {
      this.ResetAnimations();
      this.#playAreaInterval = setInterval(this.playAreaController.Update.bind(this.playAreaController), this.playAreaSpeed);
    }
    //Friert das Spiel ein
    FreezeGame() {
      this.FreezeGameEffects();
      clearInterval(this.#gameInterval);
      this.FreezePlayArea();
    }
    //Führt das Spiel fort, das zuvor eingefroren wurde
    ContinueGame() {
      this.ContinuePlayArea();
      this.ContinueGameEffects();
      this.#gameInterval = setInterval(this.UpdateGame.bind(this), this.gameSpeed);
    }
    /*Wird beim Laden eines Levels aufgerufen / Aktualisiert die Spielfeld Steuerung / Aktualisert das Spielfeld 
    in alle Klassen die Zugriff auf die Canvas und Gridgröße benötigen*/
    SetNewPlayArea(playAreaController) {
      this.playAreaController = playAreaController;
      this.playArea = playAreaController.GetPlayArea();
      this.gameView.SetNewPlayArea(this.playArea);
      this.animationController.SetNewPlayArea(this.playArea);
      this.#canvasSize = this.playArea.GetCanvasSize();
      this.#gridSize = this.playArea.GetGridSize();
    }
    //---Switching Play Area Logik---------------------------------------------------------------------------------------------------------------------
    // Methode die das Spiel auf ein Level Wechsel vorbereitet. Dabei wird eine Konfiguration übergeben, die zum nächsten Level gehört.
    PreparingSwitchPlayArea(nextLevelConfig) {
      this.FreezeGame();
      let actualAreaConfig = this.playArea.GetConfig();
      let portalAnimation = this.playArea.GetPortal().GetAnimation();
      let snakeAnimation = this.playArea.GetSnake().GetAnimation();
      let animation = this.GetNewTransitionAnimation(false, actualAreaConfig, nextLevelConfig, portalAnimation, snakeAnimation, this.transitionImage, 100, 1);
      this.StartAnimation(animation);
    }
    // Wechselt das Level im System und führt alle notwendigen Schritte aus um die Schlange zu Beginn passend zu zeichnen + bewegen.
    SwitchPlayArea(animation) {
      this.#oldSnakeBodyPartsAmount = this.playArea.GetSnake().GetBody().length;
      this.DeleteSnakeBodyPartsFromIndex(2);
      this.playArea.GetSnake().SetLastTail(null);
      this.#lastPlayArea = this.playArea;
      this.#switchPlayArea = true;
      this.LoadPlayArea(animation.GetNextAreaConfig());
      let portal = this.#lastPlayArea.GetPortal();
      portal.SetActive(false);
      this.playArea.SpawnPortalOnPlayArea(portal);
      let newAnimation = this.GetNewTransitionAnimation(
        true,
        animation.GetActualAreaConfig(),
        animation.GetNextAreaConfig(),
        animation.GetPortalAnimation(),
        animation.GetSnakeAnimation(),
        this.transitionImage,
        animation.GetSpeed(),
        1
      );
      this.StartAnimation(newAnimation);
    }
    //Das nächste Level, das zuvor im System geladen wurde, wird gestartet und das Spiel wird fortgesetzt
    StartNewPlayArea() {
      this.CreateSnake();
      this.StartPlayArea();
      this.ResetAnimations();
      this.ContinueGameEffects();
      this.#gameInterval = setInterval(this.UpdateGame.bind(this), this.gameSpeed);
    }
    /*Wird ausgefürt wenn die Schlange vollständig aus dem Portal getreten ist und das Spiel wieder seinen regulären Durchlauf nachgehen soll,
    dazu verschwindet das Portal nach einem Timeout von 5 Sekunden*/
    LevelSwitchEnding() {
      let snake = this.playArea.GetSnake();
      snake.SetLastTail(snake.GetBody()[snake.GetBody().length - 1]);
      this.#switchPlayArea = false;
      let timeout = setTimeout(this.RemovePortal.bind(this), 5e3);
      this.playArea.GetPortal().SetTimeout(timeout);
    }
    //---------------------------------------------------------------------------------------------------
    //Überprüft die Spielabhängigkeiten
    CheckGameConditions() {
      this.CheckCollision();
      this.SnakeEatPortalPotion();
      if (this.#portalPotionsDisplay.length == 3) {
        this.CreatePortal();
        this.ResetPortalPotionsDisplay();
      }
      if (this.playAreaController.PortalIsSamePositionAsSnake() && this.playArea.GetPortal().IsActive()) {
        if (this.playAreaController instanceof TempleAreaController) {
          this.PreparingSwitchPlayArea(this.arcticConfig);
        }
        if (this.playAreaController instanceof ArcticAreaController) {
          this.PreparingSwitchPlayArea(this.templeConfig);
        }
      }
      this.playAreaController.CheckPlayAreaConditions();
    }
    //Überprüft, ob die Schlange mit sich selbst kollidiert und fuehrt Ereignisse darauf aus
    CheckCollision() {
      if (this.snake.HasMushroomEffect()) return;
      const head = this.snake.GetBody()[0];
      for (let i = 1; i < this.snake.GetBody().length; i++) {
        if (head.GetPosition().x === this.snake.GetBody()[i].GetPosition().x && head.GetPosition().y === this.snake.GetBody()[i].GetPosition().y) {
          this.SoftReset();
          this.LoseLife();
          this.#audioController.PlayCollisionSound();
          if (this.#lives.IsGameOver()) {
            this.ResetGame();
          }
          break;
        }
      }
    }
    //Methode, die die Schlange oben links im Canvas platziert
    ResetSnakePosition() {
      const head = this.snake.GetBody()[0];
      head.SetPosition(new Position(0, 0));
      this.snake.SetDirection(new Direction(this.#gridSize, 0));
      const direction = this.snake.GetDirection();
      for (let i = 1; i < this.snake.GetBody().length; i++) {
        const segment = this.snake.GetBody()[i];
        const newPos = new Position(
          head.GetPosition().x - direction.x * i,
          head.GetPosition().y - direction.y * i
        );
        segment.SetPosition(newPos);
      }
      this.UpdateElementDirectionAsString(this.snake);
    }
    //---Effekte Spiel Logik-------------------------------------------------------------------------
    CreateNewBugEffect(speed, stopframe) {
      return new BugEffect(speed, stopframe);
    }
    CreateNewMushroomEffect(speed, stopframe) {
      return new MushroomEffect(speed, stopframe);
    }
    CreateNewDamageCooldownEffect(speed, stopframe) {
      return new DamageCooldownEffect(speed, stopframe);
    }
    //Führt die Aufgaben zum Starten eines Effekts aus
    StartEffect(effect) {
      let interval = setInterval(this.EffectFrameCounter.bind(this), effect.GetSpeed(), effect);
      effect.SetInterval(interval);
      effect.SetActive(true);
      this.AddCurrentEffect(effect);
    }
    //Führt die Aufgaben zum Beenden eines Effekts aus, indem es unter Anderem eine passende Deaktivierungsmethode aufruft
    StopEffect(effect) {
      clearInterval(effect.GetInterval());
      this.RemoveCurrentEffect(effect);
      if (effect instanceof DamageCooldownEffect) {
        this.DeactivateDamageCooldownEffect(effect);
      }
      if (effect instanceof MushroomEffect) {
        this.DeactivateMushroomEffect(effect);
      }
      if (effect instanceof BugEffect) {
        this.DeactivateBugEffect(effect);
      }
    }
    //Durch das Setzen des Frame Counts auf 0 wird ein Effekt zurückgesetzt
    ResetEffect(effect) {
      clearInterval(effect.GetInterval());
      effect.SetFrameCount(0);
      let interval = setInterval(this.EffectFrameCounter.bind(this), effect.GetSpeed(), effect);
      effect.SetInterval(interval);
    }
    //Zählt den Frame in einem Effekt hoch und beendet ein Effekt, falls der Counter den Max Wert erreicht
    EffectFrameCounter(effect) {
      let frameCount = effect.GetFrameCount();
      effect.SetFrameCount(++frameCount);
      if (effect.GetFrameCount() >= effect.GetStopFrame()) {
        this.StopEffect(effect);
      }
    }
    //Aktiviert den Damage Cooldown Effekt
    ActivateDamageCooldownEffect(speed, stopframe) {
      let damageCooldownEffect = this.CreateNewDamageCooldownEffect(speed, stopframe);
      let status = this.playArea.GetSnake().GetStatus();
      status.SetDamageCooldownEffect(damageCooldownEffect);
      this.StartEffect(damageCooldownEffect);
    }
    //Deakitiviert den Damage Cooldown Effekt
    DeactivateDamageCooldownEffect(effect) {
      effect.SetActive(false);
    }
    //Aktiviert den Mushroom-Effekt für eine bestimmte Dauer visuell und im Model
    ActivateMushroomEffect(speed, stopframe) {
      if (this.snake.HasBugEffect()) {
        let status2 = this.snake.GetStatus();
        this.StopEffect(status2.GetBugEffect());
      }
      let mushroomEffect = this.CreateNewMushroomEffect(speed, stopframe);
      let status = this.playArea.GetSnake().GetStatus();
      status.SetMushroomEffect(mushroomEffect);
      this.gameView.ActivateMushroomEffect();
      clearInterval(this.#gameInterval);
      this.#gameInterval = setInterval(this.UpdateGame.bind(this), 50);
      this.StartEffect(mushroomEffect);
    }
    //Deaktiviert und entfernt den Mushroom Effekt visuell und im Model
    DeactivateMushroomEffect(effect) {
      effect.SetActive(false);
      this.gameView.DeactivateMushroomEffect();
      clearInterval(this.#gameInterval);
      this.#gameInterval = setInterval(this.UpdateGame.bind(this), this.speed);
    }
    //Aktiviert den Bug-Effekt für eine bestimmte Dauer visuell und im Model
    ActivateBugEffect(speed, stopframe) {
      let bugEffect = this.CreateNewBugEffect(speed, stopframe);
      let status = this.playArea.GetSnake().GetStatus();
      status.SetBugEffect(bugEffect);
      this.gameView.ActivateBugEffect();
      clearInterval(this.#gameInterval);
      this.#gameInterval = setInterval(this.UpdateGame.bind(this), 200);
      this.StartEffect(bugEffect);
    }
    //Deaktiviert den Bug-Effekt für eine bestimmte Dauer visuell und im Model
    DeactivateBugEffect(effect) {
      effect.SetActive(false);
      this.gameView.DeactivateBugEffect();
      clearInterval(this.#gameInterval);
      this.#gameInterval = setInterval(this.UpdateGame.bind(this), this.speed);
    }
    //Beendet bzw. Deaktiviert alle aktuellen laufenden Effekte
    StopAllCurrentEffects() {
      this.#effects.forEach((effect) => {
        this.StopEffect(effect);
      });
      ;
    }
    //Friert alle Effekte im Spiel ein
    FreezeGameEffects() {
      this.#effects.forEach((effect) => {
        clearInterval(effect.GetInterval());
      });
    }
    //Führt alle eingefrorenen Effekte im Spiel fort 
    ContinueGameEffects() {
      this.#effects.forEach((effect) => {
        let interval = setInterval(this.EffectFrameCounter.bind(this), effect.GetSpeed(), effect);
        effect.SetInterval(interval);
      });
    }
    //Fügt dem Spiel ein aktiven Effekt hinzu (Speicher)
    AddCurrentEffect(effect) {
      this.#effects.push(effect);
    }
    //Entfernt dem Spiel ein bestimmten und aktiven Effekt (Speicher)
    RemoveCurrentEffect(currentEffect) {
      this.#effects.forEach((effect, index) => {
        if (currentEffect.GetInterval() == effect.GetInterval()) {
          this.#effects.splice(index, 1);
        }
      });
    }
    //---Snake Logik----------------------------------------------
    // Erzeugt die Schlange mit einer Anfangsrichtung und einem Sprite Img Layout
    CreateSnake() {
      if (!this.#switchPlayArea) {
        let direction = new Direction(this.#gridSize, 0);
        let snakeSprite = this.playArea.GetConfig().snakeSprite;
        this.snake = new Snake(direction, snakeSprite, "Right");
        this.snake.GetBody().push(this.snake.GetNewSnakePart(new Position(160, 160), "Right"));
        this.snake.GetBody().push(this.snake.GetNewSnakePart(new Position(140, 160), "Right"));
        this.snake.GetBody().push(this.snake.GetNewSnakePart(new Position(120, 160), "Right"));
        this.snake.SetLastTail(this.snake.GetBody()[this.snake.GetBody().length - 1]);
        let animation = this.GetNewPickUpAnimation(1e-5, this.snake);
        this.snake.SetAnimation(animation);
        this.playArea.SpawnSnakeOnPlayArea(this.snake);
        this.UpdateSnakeImageLifeCycle();
        this.StartAnimation(animation);
      } else {
        let snake = this.#lastPlayArea.GetSnake();
        this.MoveSnake();
        this.playArea.SpawnSnakeOnPlayArea(snake);
      }
    }
    //Löscht alle Bodyteile der Schlange von einem ausgewählten index aus 
    DeleteSnakeBodyPartsFromIndex(index) {
      let snake = this.playArea.GetSnake();
      let amount = snake.GetBody().length - index;
      snake.GetBody().splice(index, amount);
    }
    //Move Snake Spiel Logik------------------------------------------------------
    //Erzeugen eines neuen Snake Kopfes, kopieren der Werte des Alten und dem Body hinzufuegen
    AddNewSnakeHead() {
      let position = this.snake.GetBody()[0].GetPosition();
      let head = this.snake.GetNewSnakePart(position);
      this.MoveSnakeHeadGridSize(head);
      this.snake.GetBody().unshift(head);
    }
    //Erzeugen eines neuen Snake Tail, kopieren der Werte des Alten und dem Body hinzufuegen
    AddNewSnakeTail() {
      if (!this.#switchPlayArea) {
        let position = this.snake.GetBody()[this.snake.GetBody().length - 1].GetPosition();
        let movement = this.snake.GetLastTail().GetMovement();
        let tail = this.snake.GetNewSnakePart(position, movement);
        this.MoveSnakeTailGridSize(tail);
        this.snake.GetBody().push(tail);
        this.UpdateSnakeImageLifeCycle();
      } else {
        this.#oldSnakeBodyPartsAmount = this.#oldSnakeBodyPartsAmount + 1;
      }
    }
    //Loeschen des Tail Teils aus Snake Body
    DeleteSnakeTail() {
      this.snake.SetLastTail(this.snake.GetBody()[this.snake.GetBody().length - 1]);
      this.snake.GetBody().pop();
    }
    //Bewegen des Snake Kopfes nach Gridlänge in Plusrichtung
    MoveSnakeHeadGridSize(head) {
      let x = head.GetPosition().x + this.snake.GetDirection().x;
      let y = head.GetPosition().y + this.snake.GetDirection().y;
      let position = new Position(x, y);
      if (this.playAreaController.PositionSnakeEntersCanvasBorder(position)) {
        this.playAreaController.SetNewPositionSnakeEdgeOverflow(position);
      }
      head.SetPosition(position);
    }
    //Bewegen des Snake Tail nach Gridlänge in Minusrichtung
    MoveSnakeTailGridSize(tail) {
      let x = tail.GetPosition().x - this.snake.GetLastTail().GetDirection().x;
      let y = tail.GetPosition().y - this.snake.GetLastTail().GetDirection().y;
      let position = new Position(x, y);
      if (this.playAreaController.PositionSnakeEntersCanvasBorder(position)) {
        this.playAreaController.SetNewPositionSnakeEdgeOverflow(position);
      }
      tail.SetPosition(position);
    }
    //Bewegung der Schlange über das Spielfeld
    MoveSnake() {
      if (!this.#switchPlayArea) {
        this.AddNewSnakeHead();
        this.DeleteSnakeTail();
        this.UpdateSnakeImageLifeCycle();
      } else {
        this.AddNewSnakeHead();
        this.UpdateSnakeImageLifeCycle();
        this.#oldSnakeBodyPartsAmount = this.#oldSnakeBodyPartsAmount - 1;
        if (this.#oldSnakeBodyPartsAmount == 0) {
          this.LevelSwitchEnding();
        }
      }
    }
    //---Image Lifecycle Logik-------------------------------------------------
    // Verändert das Movement der BodyTeile damit darauf die Bilder erzeugt werden können.
    UpdateSnakeImageLifeCycle() {
      this.SetMovementSnakeHead();
      this.SetMovementFirstBodyPart();
      this.SetMovementPreviousTail();
      this.SetMovementTail();
    }
    //Aktualisiert die Bewegung des Kopfes (Gleich zu sehen wie die Bewegung der Schlange)
    SetMovementSnakeHead() {
      let head = this.snake.GetBody()[0];
      let movement = this.snake.GetActualMovement();
      switch (movement) {
        case "Right":
          head.SetMovement("Right");
          break;
        case "Left":
          head.SetMovement("Left");
          break;
        case "Up":
          head.SetMovement("Up");
          break;
        case "Down":
          head.SetMovement("Down");
          break;
      }
      this.UpdateElementStringAsDirection(head);
    }
    //Aktualisiert die Bewegung des ersten Snake Körper Teils (Unterschied zwischen Ecke und Normal)
    SetMovementFirstBodyPart() {
      let firstBodyPart = this.snake.GetBody()[1];
      if (this.snake.IsSwitchingDirection()) {
        switch (this.snake.GetEdgeMovement()) {
          case "RightUp":
            firstBodyPart.SetMovement("RightUp");
            break;
          case "LeftUp":
            firstBodyPart.SetMovement("LeftUp");
            break;
          case "RightDown":
            firstBodyPart.SetMovement("RightDown");
            break;
          case "LeftDown":
            firstBodyPart.SetMovement("LeftDown");
            break;
        }
        this.snake.SetSwitchingDirection(false);
      } else {
        if (!firstBodyPart.IsEdge()) {
          switch (this.snake.GetActualMovement()) {
            case "Right":
              firstBodyPart.SetMovement("Right");
              break;
            case "Left":
              firstBodyPart.SetMovement("Left");
              break;
            case "Up":
              firstBodyPart.SetMovement("Up");
              break;
            case "Down":
              firstBodyPart.SetMovement("Down");
              break;
          }
        }
      }
      this.UpdateElementStringAsDirection(firstBodyPart);
    }
    //Hier wird eine Ecke zum Vorgänger des Schanz Teils gesetzt, falls die Schlange ein neues Schwanz Teil bekommt und die Information der Ecke bereits verloren ist
    SetMovementPreviousTail() {
      let previousTail = this.snake.GetBody()[this.snake.GetBody().length - 2];
      let previousTailMovement = previousTail.GetMovement();
      let tailMovement = this.snake.GetBody()[this.snake.GetBody().length - 1].GetMovement();
      if (previousTailMovement == "Up" && tailMovement == "Right" || previousTailMovement == "Left" && tailMovement == "Down") {
        previousTail.SetMovement("RightUp");
      } else if (previousTailMovement == "Down" && tailMovement == "Right" || previousTailMovement == "Left" && tailMovement == "Up") {
        previousTail.SetMovement("RightDown");
      } else if (previousTailMovement == "Up" && tailMovement == "Left" || previousTailMovement == "Right" && tailMovement == "Down") {
        previousTail.SetMovement("LeftUp");
      } else if (previousTailMovement == "Down" && tailMovement == "Left" || previousTailMovement == "Right" && tailMovement == "Up") {
        previousTail.SetMovement("LeftDown");
      }
    }
    //Aktualisiert die Bewegung des Tail Teils 
    SetMovementTail() {
      let tail = this.snake.GetBody()[this.snake.GetBody().length - 1];
      let previousSnakePart = this.snake.GetBody()[this.snake.GetBody().length - 2];
      if (!previousSnakePart.IsEdge()) {
        tail.SetMovement(previousSnakePart.GetMovement());
      }
      this.UpdateElementStringAsDirection(tail);
    }
    //Konvertierung der Ausrichtung in Bewegung und das Aktuallisieren der Bewegung im Model
    UpdateElementDirectionAsString(element) {
      let direction = element.GetDirection();
      element.SetLastMovement(element.GetActualMovement());
      if (direction.EqualsDirection(new Direction(-this.#gridSize, 0))) {
        element.SetActualMovement("Left");
      }
      if (direction.EqualsDirection(new Direction(0, -this.#gridSize))) {
        element.SetActualMovement("Up");
      }
      if (direction.EqualsDirection(new Direction(this.#gridSize, 0))) {
        element.SetActualMovement("Right");
      }
      if (direction.EqualsDirection(new Direction(0, this.#gridSize))) {
        element.SetActualMovement("Down");
      }
    }
    //Konvertierung der Bewegung in eine Ausrichtung und das Aktualisieren der Ausrichtung im Model
    UpdateElementStringAsDirection(element) {
      let string = element.GetMovement();
      switch (string) {
        case "Right":
          element.SetDirection(new Direction(this.#gridSize, 0));
          break;
        case "Left":
          element.SetDirection(new Direction(-this.#gridSize, 0));
          break;
        case "Up":
          element.SetDirection(new Direction(0, -this.#gridSize));
          break;
        case "Down":
          element.SetDirection(new Direction(0, this.#gridSize));
          break;
        default:
          element.SetDirection(null);
      }
    }
    //Aktualisierung der letzten Eckenbewegung / Wendung der Schlange
    UpdateElementSwitchedDirection(element) {
      if (element.GetActualMovement() == "Up" && element.GetLastMovement() == "Right" || element.GetActualMovement() == "Left" && element.GetLastMovement() == "Down") {
        element.SetEdgeMovement("RightUp");
      } else if (element.GetActualMovement() == "Down" && element.GetLastMovement() == "Right" || element.GetActualMovement() == "Left" && element.GetLastMovement() == "Up") {
        element.SetEdgeMovement("RightDown");
      } else if (element.GetActualMovement() == "Up" && element.GetLastMovement() == "Left" || element.GetActualMovement() == "Right" && element.GetLastMovement() == "Down") {
        element.SetEdgeMovement("LeftUp");
      } else if (element.GetActualMovement() == "Down" && element.GetLastMovement() == "Left" || element.GetActualMovement() == "Right" && element.GetLastMovement() == "Up") {
        element.SetEdgeMovement("LeftDown");
      } else {
        element.SetEdgeMovement(null);
      }
    }
    //---Cetipede Logic-------------------------------------------------------------------------------------------------
    CreateCentipedeEndPosition() {
      let x = (Math.floor(Math.random() * (this.#canvasSize / this.#gridSize - 14)) + 7) * this.#gridSize;
      let y = (Math.floor(Math.random() * (this.#canvasSize / this.#gridSize - 14)) + 7) * this.#gridSize;
      this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x, y)));
      const randEdge = Math.floor(Math.random() * 4);
      let bug;
      let position;
      let direction;
      if (randEdge === 0) {
        for (let i = 1; i <= 6; i++) {
          this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x + i * this.#gridSize, y)));
          if (Math.floor(Math.random() * 3) === 1) {
            if (Math.floor(Math.random() * 2) === 1) {
              this.CentipedeCornerMovement(x + i * this.#gridSize, y, "up", 6 - i);
              this.CreateCentipede(x + i * this.#gridSize, y, "right", "up");
              i = 6;
            } else {
              this.CentipedeCornerMovement(x + i * this.#gridSize, y, "down", 6 - i);
              this.CreateCentipede(x + i * this.#gridSize, y, "right", "down");
              i = 6;
            }
          }
        }
      } else if (randEdge === 1) {
        for (let i = 1; i <= 6; i++) {
          this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x - i * this.#gridSize, y)));
          if (Math.floor(Math.random() * 3) === 1) {
            if (Math.floor(Math.random() * 2) === 1) {
              this.CentipedeCornerMovement(x - i * this.#gridSize, y, "up", 6 - i);
              this.CreateCentipede(x - i * this.#gridSize, y, "left", "up");
              i = 6;
            } else {
              this.CentipedeCornerMovement(x - i * this.#gridSize, y, "down", 6 - i);
              this.CreateCentipede(x - i * this.#gridSize, y, "left", "down");
              i = 6;
            }
          }
        }
      } else if (randEdge === 2) {
        for (let i = 1; i <= 6; i++) {
          this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x, y - i * this.#gridSize)));
          if (Math.floor(Math.random() * 3) === 1) {
            if (Math.floor(Math.random() * 2) === 1) {
              this.CentipedeCornerMovement(x, y - i * this.#gridSize, "left", 6 - i);
              this.CreateCentipede(x, y - i * this.#gridSize, "up", "left");
              i = 6;
            } else {
              this.CentipedeCornerMovement(x, y - i * this.#gridSize, "right", 6 - i);
              this.CreateCentipede(x, y - i * this.#gridSize, "up", "right");
              i = 6;
            }
          }
        }
      } else {
        for (let i = 1; i <= 6; i++) {
          this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x, y + i * this.#gridSize)));
          if (Math.floor(Math.random() * 3) === 1) {
            if (Math.floor(Math.random() * 2) === 1) {
              this.CentipedeCornerMovement(x, y + i * this.#gridSize, "left", 6 - i);
              this.CreateCentipede(x, y + i * this.#gridSize, "down", "left");
              i = 6;
            } else {
              this.CentipedeCornerMovement(x, y + i * this.#gridSize, "right", 6 - i);
              this.CreateCentipede(x, y + i * this.#gridSize, "down", "right");
              i = 6;
            }
          }
        }
      }
    }
    CentipedeCornerMovement(x, y, direction, remainingLength) {
      switch (direction) {
        case "right":
          for (let i = 1; i <= remainingLength; i++) {
            this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x + i * this.#gridSize, y)));
          }
          break;
        case "left":
          for (let i = 1; i <= remainingLength; i++) {
            this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x - i * this.#gridSize, y)));
          }
          break;
        case "up":
          for (let i = 1; i <= remainingLength; i++) {
            this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x, y - i * this.#gridSize)));
          }
          break;
        case "down":
          for (let i = 1; i <= remainingLength; i++) {
            this.fullCentipedeEndPosition.push(new CentipedeEndPosition(new Position(x, y + i * this.#gridSize)));
          }
          break;
      }
    }
    CreateCentipede(x, y, direction, turningDirection) {
      setTimeout(() => {
        let centipedeSprite = [
          this.CreateNewImage("images/Centipede/Centipede_head_right.gif"),
          //0
          this.CreateNewImage("images/Centipede/Centipede_head_left.gif"),
          //1
          this.CreateNewImage("images/Centipede/Centipede_head_up.gif"),
          //2
          this.CreateNewImage("images/Centipede/Centipede_head_down.gif"),
          //3
          this.CreateNewImage("images/Centipede/Centipede_body_right.gif"),
          //4
          this.CreateNewImage("images/Centipede/Centipede_body_up.gif"),
          //5
          this.CreateNewImage("images/Centipede/Centipede_turn_right_up.gif"),
          //6
          this.CreateNewImage("images/Centipede/Centipede_turn_right_down.gif"),
          //7
          this.CreateNewImage("images/Centipede/Centipede_turn_left_up.gif"),
          //8
          this.CreateNewImage("images/Centipede/Centipede_turn_left_down.gif")
          //9
        ];
        switch (direction) {
          case "right":
            this.centipede = new Centipede(0, y, direction, new Position(x, y), turningDirection, centipedeSprite);
            break;
          case "left":
            this.centipede = new Centipede(this.#canvasSize, y, direction, new Position(x, y), turningDirection, centipedeSprite);
            break;
          case "up":
            this.centipede = new Centipede(x, this.#canvasSize, direction, new Position(x, y), turningDirection, centipedeSprite);
            break;
          case "down":
            this.centipede = new Centipede(x, 0, direction, new Position(x, y), turningDirection, centipedeSprite);
            break;
        }
      }, 2e3);
    }
    MoveCentipede() {
      if (this.centipede.length != 0) {
        if (this.centipede.GetBody()[0].GetPosition().x === this.centipede.GetTurningPoint().x && this.centipede.GetBody()[0].GetPosition().y === this.centipede.GetTurningPoint().y) {
          this.centipede.GetBody()[0].SetMovement(this.centipede.GetTurningDirection());
        }
        if (this.centipede.GetBody()[0].GetPosition().x === this.fullCentipedeEndPosition[this.fullCentipedeEndPosition.length - 1].GetPosition().x && this.centipede.GetBody()[0].GetPosition().y === this.fullCentipedeEndPosition[this.fullCentipedeEndPosition.length - 1].GetPosition().y) {
          return;
        }
        this.AddNewCentipedeHead();
        if (this.centipede.GetBody().length > 7) {
          this.DeleteCentipedeTail();
        }
      }
    }
    AddNewCentipedeHead() {
      let position = this.centipede.GetBody()[0].GetPosition();
      let movement = this.centipede.GetBody()[0].GetMovement();
      let head = this.centipede.GetNewCentipedePart(position, movement);
      this.MoveCentipedeHeadGridSize(head);
      this.centipede.GetBody().unshift(head);
    }
    MoveCentipedeHeadGridSize(head) {
      let x;
      let y;
      let position;
      switch (head.GetMovement()) {
        case "right":
          x = head.GetPosition().x + this.#gridSize;
          y = head.GetPosition().y;
          position = new Position(x, y);
          head.SetPosition(position);
          break;
        case "left":
          x = head.GetPosition().x - this.#gridSize;
          y = head.GetPosition().y;
          position = new Position(x, y);
          head.SetPosition(position);
          break;
        case "up":
          x = head.GetPosition().x;
          y = head.GetPosition().y - this.#gridSize;
          position = new Position(x, y);
          head.SetPosition(position);
          break;
        case "down":
          x = head.GetPosition().x;
          y = head.GetPosition().y + this.#gridSize;
          position = new Position(x, y);
          head.SetPosition(position);
          break;
      }
    }
    DeleteCentipedeTail() {
      this.centipede.GetBody().pop();
    }
    CheckCollisionCentipede() {
      if (this.centipede != 0) {
        const head = this.centipede.GetBody()[0];
        for (let i = 1; i < this.snake.GetBody().length; i++) {
          if (head.GetPosition().x === this.snake.GetBody()[i].GetPosition().x && head.GetPosition().y === this.snake.GetBody()[i].GetPosition().y) {
            this.centipede = [];
            this.fullCentipedeEndPosition = [];
          }
        }
      }
    }
    DespawnCentipede() {
      this.centipede = [];
      this.fullCentipedeEndPosition = [];
    }
    //---Weather Rain Logik----------------------------------------------------------------------------
    CreateRainAnimation(duration) {
      let rain = new Rain(duration);
      this.CreateRainDrops(rain);
      let animation = this.GetNewDrawAnimation(10, rain);
      rain.SetAnimation(animation);
      this.playArea.SpawnWeatherOnPlayArea(rain);
      this.StartAnimation(animation);
      let rainTimeout = setTimeout(this.StopAnimation.bind(this), duration, animation);
      rain.SetTimeout(rainTimeout);
    }
    CreateRainDrops(rain) {
      let raindrops = rain.GetRaindrops();
      let color = "rgba(0, 0, 224, 0.5)";
      for (let index = 0; index < rain.GetNumberOfDrops(); index++) {
        let length = Math.random() * 20 + 10;
        let position = new Position(Math.random() * this.#canvasSize, Math.random() * this.#canvasSize);
        raindrops.push(rain.GetNewRainDrop(position, length, color));
      }
    }
    UpdateRaindrops(animation) {
      let rain = animation.GetModel();
      let raindrops = rain.GetRaindrops();
      raindrops.forEach((drop) => {
        rain.SetLastRaindrops(drop);
        let position = drop.GetPosition();
        position.y += drop.GetSpeed();
        if (position.y > this.#canvasSize) {
          position.y = 0;
          position.x = Math.random() * this.#canvasSize;
        }
        drop.SetPosition(position);
      });
    }
    DrawColorFilterOnPlayArea(color) {
      let filter = new Filter(color);
      this.playArea.SetFilter(filter);
      this.gameView.DrawColorFilterOnPlayArea(filter);
    }
    //---Portal Logik-----------------------------------------------------------------------
    //Erzeugt ein Portal für das Spiel
    CreatePortal() {
      let gridLength = 5;
      let startposition = this.playAreaController.GetNewValidRandomAreaStartPosition(gridLength);
      let area = this.playAreaController.GetNewAreaField(startposition, gridLength);
      let portal = new Portal(area, this.portalSprite);
      let animation = this.GetNewIdleAnimation(1e-3, portal);
      portal.SetAnimation(animation);
      this.playArea.SpawnPortalOnPlayArea(portal);
      this.StartAnimation(animation);
    }
    //Entfernt ein Portal auf dem Spielfeld
    RemovePortal() {
      let animation = this.playArea.GetPortal().GetAnimation();
      this.StopAnimation(animation);
      this.playArea.RemovePortal();
    }
    //Erzeugt ein PortalPotion für das Spiel
    CreatePortalPotion() {
      let gridLength = 2;
      let startposition = this.playAreaController.GetNewValidRandomAreaStartPosition(gridLength);
      let area = this.playAreaController.GetNewAreaField(startposition, gridLength);
      let portalPotion = new PortalPotion(area, this.portalPotionsSprite, this.portalPotionImage);
      let animation = this.GetNewIdleAnimation(20, portalPotion);
      portalPotion.SetAnimation(animation);
      this.playArea.SpawnPortalPotionOnPlayArea(portalPotion);
      this.StartAnimation(animation);
    }
    //Entfernt ein PortalPotion auf dem Spielfeld
    RemovePortalPotion(portalPotion) {
      let animation = portalPotion.GetAnimation();
      this.StopAnimation(animation);
      this.playArea.RemovePortalPotion();
    }
    //Kondition, wenn die Schlange ein PortalPotion isst
    SnakeEatPortalPotion() {
      let potions = this.playArea.GetPortalPotions();
      potions.forEach((potion, index) => {
        if (this.playAreaController.AreaElementIsSamePositionAsSnake(potion)) {
          this.StopAnimation(potion.GetAnimation());
          this.playArea.RemovePortalPotion(index);
          this.#portalPotionsDisplay.push(potion);
          this.#audioController.PlayEatingSound();
        }
      });
    }
    //Zurücksetzen der PortalPotion Anzeige (Speicher)
    ResetPortalPotionsDisplay() {
      this.#portalPotionsDisplay = [];
    }
  };
  var gameController = new GameController();
})();
