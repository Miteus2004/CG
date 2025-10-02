import { CGFobject } from "../lib/CGF.js";
import { MyDiamond } from "./MyDiamond.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyParallelogram } from "./MyParallelogram.js";

export class MyTangram extends CGFobject {
  constructor(scene) {
    super(scene);
    this.initObjects();
  }

  initObjects() {
    this.diamond = new MyDiamond(this.scene);
    this.triangleBig1 = new MyTriangleBig(this.scene);
    this.triangleBig2 = new MyTriangleBig(this.scene);
    this.triangle = new MyTriangle(this.scene);
    this.triangleSmall1 = new MyTriangleSmall(this.scene);
    this.triangleSmall2 = new MyTriangleSmall(this.scene);
    this.parallelogram = new MyParallelogram(this.scene);
  }

  display() {
    // Losango (verde)
    var rotDiamond = [
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        0, 0, 0, 1
    ];
    var transDiamond = [
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        0.5, 4.5, 0, 1
    ];
    this.scene.pushMatrix();
    this.scene.multMatrix(transDiamond);
    this.scene.multMatrix(rotDiamond);
    this.scene.setDiffuse(0, 1, 0, 1); // Verde
    this.diamond.display();
    this.scene.popMatrix();

    // Triângulo grande 1 (laranja)
    this.scene.pushMatrix();
    this.scene.translate(0, 2, 0);
    this.scene.rotate(Math.PI / 2, 0, 0, -1);
    this.scene.setDiffuse(1, 0.5, 0, 1); // Laranja
    this.triangleBig1.display();
    this.scene.popMatrix();

    // Triângulo grande 2 (azul)
    this.scene.pushMatrix();
    this.scene.translate(1, -1, 0);
    this.scene.rotate(-Math.PI / 2, 0, 0, -1);
    this.scene.setDiffuse(0, 0, 1, 1); // Azul
    this.triangleBig2.display();
    this.scene.popMatrix();

    // Paralelogramo (amarelo)
    this.scene.pushMatrix();
    this.scene.translate(0, 2, 0);
    this.scene.rotate(Math.PI / 2, 0, 0, 1);
    this.scene.scale(-1, 1, 1);
    this.scene.setDiffuse(1, 1, 0, 1); // Amarelo
    this.parallelogram.display();
    this.scene.popMatrix();

    // Triângulo médio (rosa)
    this.scene.pushMatrix();
    //this.scene.translate(0.5, 0.288, 0); // Ajusta a posição para o centro correto
    this.scene.rotate(-(3 * Math.PI) / 4, 0, 0, 1);
    this.scene.translate(2.4, 1, 0);
    this.scene.setDiffuse(1, 0.5, 0.75, 1); // Rosa
    this.triangle.display();
    this.scene.popMatrix();

    // Triângulo pequeno 1 (vermelho)
    this.scene.pushMatrix();
    this.scene.rotate(Math.PI / 4, 0, 0, 1);
    this.scene.translate(-3.9, -0.5, 0);
    this.scene.setDiffuse(1, 0, 0, 1); // Vermelho
    this.triangleSmall1.display();
    this.scene.popMatrix();

    // Triângulo pequeno 2 (roxo)
    this.scene.pushMatrix();
    this.scene.translate(1.1, -3.1, 0);
    this.scene.rotate(3 * Math.PI / 4, 0, 0, 1);
    this.scene.setDiffuse(0.5, 0, 1, 1); // Roxo
    this.triangleSmall2.display();
    this.scene.popMatrix();
  }
}
