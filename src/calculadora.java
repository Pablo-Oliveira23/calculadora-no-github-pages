import java.util.Scanner;

public class calculadora {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.println("CALCULADORA BÁSICA");

        int menu;
        do {
            System.out.println("\n|   ESCOLHA A OPERAÇÃO DIGITANDO O NÚMERO CORRESPONDENTE  |");
            System.out.println("(1) - Adição");
            System.out.println("(2) - Subtração");
            System.out.println("(3) - Multiplicação");
            System.out.println("(4) - Divisão");
            System.out.println("(5) - Sair");
            System.out.print("OPERAÇÃO: ");
            menu = scanner.nextInt();

            if (menu == 5) {
                System.out.println("Calculadora encerrada.");
                break;
            }

            if (menu < 1 || menu > 4) {
                System.out.println("Opção inválida. Por favor, escolha uma operação válida.");
                continue;
            }

            System.out.print("Digite o primeiro número: ");
            double num1 = scanner.nextDouble();
            System.out.print("Digite o segundo número: ");
            double num2 = scanner.nextDouble();

            switch (menu) {
                case 1:
                    System.out.println("Resultado da adição: " + (num1 + num2));
                    break;
                case 2:
                    System.out.println("Resultado da subtração: " + (num1 - num2));
                    break;
                case 3:
                    System.out.println("Resultado da multiplicação: " + (num1 * num2));
                    break;
                case 4:
                    if (num2 != 0) {
                        System.out.println("Resultado da divisão: " + (num1 / num2));
                    } else {
                        System.out.println("Erro: Divisão por zero não é permitida!");
                    }
                    break;
            }
        }

        while (true);

        scanner.close();
    }
}
