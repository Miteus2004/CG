import { CGFobject } from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';

/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene - Reference to MyScene object
 * @param topTexture - Texture for the top face (+Y)
 * @param frontTexture - Texture for the front face (+Z)
 * @param rightTexture - Texture for the right face (+X)
 * @param backTexture - Texture for the back face (-Z)
 * @param leftTexture - Texture for the left face (-X)
 * @param bottomTexture - Texture for the bottom face (-Y)
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene, topTexture = null, frontTexture = null, rightTexture = null, backTexture = null, leftTexture = null, bottomTexture = null) {
        super(scene);
        this.quad = new MyQuad(scene);

        // Store textures for each face
        this.textures = {
            top: topTexture,
            front: frontTexture,
            right: rightTexture,
            back: backTexture,
            left: leftTexture,
            bottom: bottomTexture
        };
    }

    display() {
        const applyTexture = (texture) => {
            if (texture) {
                texture.bind();
                this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST); // NEAREST FILTERING
            }
        };

        // Top face (+Y)
        this.scene.pushMatrix();
        this.scene.translate(0, 0.5, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        applyTexture(this.textures.top);
        this.quad.display();
        this.scene.popMatrix();

        // Front face (+Z)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.5);
        applyTexture(this.textures.front);
        this.quad.display();
        this.scene.popMatrix();

        // Right face (+X)
        this.scene.pushMatrix();
        this.scene.translate(0.5, 0, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        applyTexture(this.textures.right);
        this.quad.display();
        this.scene.popMatrix();

        // Back face (-Z)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -0.5);
        this.scene.rotate(Math.PI, 0, 1, 0);
        applyTexture(this.textures.back);
        this.quad.display();
        this.scene.popMatrix();

        // Left face (-X)
        this.scene.pushMatrix();
        this.scene.translate(-0.5, 0, 0);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        applyTexture(this.textures.left);
        this.quad.display();
        this.scene.popMatrix();

        // Bottom face (-Y)
        this.scene.pushMatrix();
        this.scene.translate(0, -0.5, 0);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        applyTexture(this.textures.bottom);
        this.quad.display();
        this.scene.popMatrix();
    }
}