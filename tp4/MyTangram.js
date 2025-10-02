import { CGFobject, CGFappearance } from "../lib/CGF.js";
import { MyDiamond } from "./MyDiamond.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyParallelogram } from "./MyParallelogram.js";

export class MyTangram extends CGFobject {
  constructor(scene) {
    super(scene);
    this.initMaterials();
  }

  initMaterials() {
    this.diamond = new MyDiamond(this.scene);
    this.triangleBig1 = new MyTriangleBig(this.scene, [1, 0, 1, 1, 0.5, 0.5, 1, 0, 1, 1, 0.5, 0.5]);
    this.triangleBig2 = new MyTriangleBig(this.scene, [0, 0, 1, 0, 0.5, 0.5, 0, 0, 1, 0, 0.5, 0.5]);
    this.triangle = new MyTriangle(this.scene);
    this.triangleSmall1 = new MyTriangleSmall(this.scene, [0.75, 0.75, 0.25, 0.75, 0.5, 0.5, 0.75, 0.75, 0.25, 0.75, 0.5, 0.5]);
    this.triangleSmall2 = new MyTriangleSmall(this.scene, [0, 0.5, 0, 0, 0.25, 0.25, 0, 0.5, 0, 0, 0.25, 0.25]);
    this.parallelogram = new MyParallelogram(this.scene);

    // this.diamond
    this.diamondMaterial = new CGFappearance(this.scene);
    this.diamondMaterial.setAmbient(0, 1, 0, 1.0);
    this.diamondMaterial.setDiffuse(0, 1, 0, 1); // Verde
    this.diamondMaterial.setSpecular(0, 0, 0, 1.0);
    this.diamondMaterial.setShininess(10.0);

    // this.triangleBig
    this.triangleOrangeMaterial = new CGFappearance(this.scene);
    this.triangleOrangeMaterial.setAmbient(1, 0.5, 0, 1);
    this.triangleOrangeMaterial.setDiffuse(1, 0.5, 0, 1); // Laranja
    this.triangleOrangeMaterial.setSpecular(0, 0, 0, 1.0);
    this.triangleOrangeMaterial.setShininess(10.0);

    // this.triangleBig
    this.triangleBlueMaterial = new CGFappearance(this.scene);
    this.triangleBlueMaterial.setAmbient(0, 0, 1, 1);
    this.triangleBlueMaterial.setDiffuse(0, 0, 1, 1); // Azul
    this.triangleBlueMaterial.setSpecular(0, 0, 0, 1.0);
    this.triangleBlueMaterial.setShininess(10.0);

    // this.paralellogram
    this.paralellogramMaterial = new CGFappearance(this.scene);
    this.paralellogramMaterial.setAmbient(1, 1, 0, 1);
    this.paralellogramMaterial.setDiffuse(1, 1, 0, 1); // Amarelo
    this.paralellogramMaterial.setSpecular(0, 0, 0, 1.0);
    this.paralellogramMaterial.setShininess(10.0);    

    // this.triangle 
    this.trianglePinkMaterial = new CGFappearance(this.scene);
    this.trianglePinkMaterial.setAmbient(1, 0.5, 0.75, 1);
    this.trianglePinkMaterial.setDiffuse(1, 0.5, 0.75, 1); // Rosa
    this.trianglePinkMaterial.setSpecular(0, 0, 0, 1.0);
    this.trianglePinkMaterial.setShininess(10.0);

    // this.triangleSmall
    this.triangleRedMaterial = new CGFappearance(this.scene);
    this.triangleRedMaterial.setAmbient(1, 0, 0, 1);
    this.triangleRedMaterial.setDiffuse(1, 0, 0, 1); // Vermelho
    this.triangleRedMaterial.setSpecular(0, 0, 0, 1.0);
    this.triangleRedMaterial.setShininess(10.0);

    // this.triangleSmall
    this.trianglePurpleMaterial = new CGFappearance(this.scene);
    this.trianglePurpleMaterial.setAmbient(0.5, 0, 1, 1);
    this.trianglePurpleMaterial.setDiffuse(0.5, 0, 1, 1); // Roxo
    this.trianglePurpleMaterial.setSpecular(0, 0, 0, 1.0);
    this.trianglePurpleMaterial.setShininess(10.0); 
    
    // Tangram texture
    this.texture = new CGFappearance(this.scene);
    this.texture.setAmbient(0.1, 0.1, 0.1, 1);
    this.texture.setDiffuse(0.9, 0.9, 0.9, 1);
    this.texture.setSpecular(0.1, 0.1, 0.1, 1);
    this.texture.setShininess(10.0);
    this.texture.loadTexture('images/tangram.png');
}

  display() {
    // Losango (verde)
    var transDiamond = [
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        0.5, 4.5, 0, 1
    ];
    this.scene.pushMatrix();
    this.scene.multMatrix(transDiamond);
    //this.diamondMaterial.apply();
    this.texture.apply();
    this.diamond.display();
    this.scene.popMatrix();

    // Triângulo grande 1 (laranja)
    this.scene.pushMatrix();
    this.scene.translate(0, 2, 0);
    this.scene.rotate(Math.PI / 2, 0, 0, -1);
    //this.triangleOrangeMaterial.apply();
    this.texture.apply();
    this.triangleBig1.display();
    this.scene.popMatrix();

    // Triângulo grande 2 (azul)
    this.scene.pushMatrix();
    this.scene.translate(1, -1, 0);
    this.scene.rotate(-Math.PI / 2, 0, 0, -1);
    //this.triangleBlueMaterial.apply();  
    this.texture.apply();
    this.triangleBig2.display();
    this.scene.popMatrix();

    // Paralelogramo (amarelo)
    this.scene.pushMatrix();
    this.scene.translate(0, 2, 0);
    this.scene.rotate(Math.PI / 2, 0, 0, 1);
    this.scene.scale(-1, 1, 1);
    //this.paralellogramMaterial.apply();
    this.texture.apply();
    this.parallelogram.display();
    this.scene.popMatrix();

    // Triângulo médio (rosa)
    this.scene.pushMatrix();
    this.scene.rotate(-(3 * Math.PI) / 4, 0, 0, 1);
    this.scene.translate(2.4, 1, 0);
    //this.trianglePinkMaterial.apply();
    this.texture.apply();
    this.triangle.display();
    this.scene.popMatrix();

    // Triângulo pequeno 1 (vermelho)
    this.scene.pushMatrix();
    this.scene.rotate(Math.PI / 4, 0, 0, 1);
    this.scene.translate(-3.9, -0.5, 0);
    //this.triangleRedMaterial.apply();
    this.texture.apply();
    this.triangleSmall1.display();
    this.scene.popMatrix();

    // Triângulo pequeno 2 (roxo)
    this.scene.pushMatrix();
    this.scene.translate(1.1, -3.1, 0);
    this.scene.rotate(3 * Math.PI / 4, 0, 0, 1);
    //this.trianglePurpleMaterial.apply();
    this.texture.apply();
    this.triangleSmall2.display();
    this.scene.popMatrix();
  }

  enableNormalViz(){
    this.diamond.enableNormalViz()
    this.triangleBig1.enableNormalViz()
    this.triangleBig2.enableNormalViz()
    this.parallelogram.enableNormalViz()
    this.triangle.enableNormalViz()
    this.triangleSmall1.enableNormalViz()
    this.triangleSmall2.enableNormalViz()
  };

  disableNormalViz(){
    this.diamond.disableNormalViz()
    this.triangleBig1.disableNormalViz()
    this.triangleBig2.disableNormalViz()
    this.parallelogram.disableNormalViz()
    this.triangle.disableNormalViz()
    this.triangleSmall1.disableNormalViz()
    this.triangleSmall2.disableNormalViz()
  };
}
